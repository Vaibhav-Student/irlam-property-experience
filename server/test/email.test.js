const { test } = require('node:test');
const assert = require('node:assert/strict');
const mail = require('../src/utils/email');
const alerts = require('../src/utils/emailAlerts');
const User = require('../src/modules/users/User');
const Viewing = require('../src/modules/bookings/Viewing');
const otp = require('../src/modules/auth/otpService');

function setup(t) {
  Object.assign(process.env, {RESEND_API_KEY:'fixture', MAIL_FROM:'sender@example.test', MAIL_OFFICE:'office@example.test'});
  const messages = [];
  t.mock.method(global, 'fetch', async (url, options) => {
    assert.equal(url,'https://api.resend.com/emails');
    messages.push(JSON.parse(options.body));
    return Response.json({id:'fixture'});
  });
  return messages;
}

test('Email code matches the stored hash and provider failure returns 503', async t => {
  const messages = setup(t);
  const user = { email:'client@example.test', save:async () => {} };
  await otp.generateAndSaveOtp(user);
  const code = messages[0].text.match(/\d{6}/)[0];
  assert.ok(otp.verifyOtp(user, code));
  assert.notEqual(user.otpCode, code);
  global.fetch.mock.mockImplementation(async () => new Response('', {status:429}));
  await assert.rejects(otp.generateAndSaveOtp(user), /sending limit/);
  assert.ok(otp.verifyOtp(user, code));
});

test('Guest, account and office notifications exclude internal notes', async t => {
  const messages = setup(t);
  const row = {_id:'sample',guestDetails:{email:'guest@example.test'},status:'Pending',adminNotes:'private'};
  await mail.request('Viewing',row,'request received',undefined,true);
  await mail.request('Enquiry',{...row,email:'client@example.test',adminReply:'Welcome'},'updated');
  await mail.request('Valuation',row,'updated','owner@example.test');
  await mail.passwordChanged({email:'owner@example.test'});
  assert.deepEqual(messages.map(m=>m.to[0]),['guest@example.test','office@example.test','client@example.test','owner@example.test','owner@example.test']);
  assert.match(messages[2].text,/Welcome/);
  assert.ok(!JSON.stringify(messages).includes('private'));
});

test('Alerts filter by consent, publication and saved property', async t => {
  setup(t);
  const filters = [];
  t.mock.method(User,'find',query => {
    filters.push(query);
    return {select(){return this;},lean(){return this;},cursor:()=>[]};
  });
  const row = {_id:'p',status:'Available',price:10};
  await alerts.listing({...row,status:'Draft'});
  await alerts.listing(row);
  await alerts.listing(row,{status:'Available',price:20});
  await alerts.newsletter({contentType:'blog',category:'Local market',isPublished:true});
  assert.equal(filters.length,3);
  assert.ok(filters.every(q=>q.isVerified && q.isActive));
  assert.ok(filters[0]['preferences.listings']);
  assert.ok(filters[1]['preferences.priceChanges'] && filters[1].savedProperties==='p');
  assert.ok(filters[2]['preferences.newsletter']);
});

test('Reminder sent once for eligible customer and marked after acceptance', async t => {
  const messages = setup(t);
  const customer = {isVerified:true,isActive:true,email:'client@example.test',preferences:{viewings:true}};
  t.mock.method(Viewing,'find',()=>({populate(){return this;},cursor:()=>[{customer},{customer:{...customer,preferences:{}}}]}));
  const mark = t.mock.method(Viewing,'updateOne',async ()=>{});
  await alerts.reminders(new Date('2030-01-01T12:00:00Z'));
  assert.equal(messages.length,1);
  assert.equal(mark.mock.calls[0].arguments[1].$set.reminderDate,'2030-01-02');
});

test('Resend failures expose only safe delivery guidance', async t => {
  setup(t);
  const { errorHandler } = require('../src/middleware/errorMiddleware');
  let body;
  const res = {status(){return this;},json(data){body=data;}};
  global.fetch.mock.mockImplementation(async () => Response.json({
    message:'You can only send testing emails to your own email address (private@example.test)'
  }, {status:403}));
  await assert.rejects(mail.send('client@example.test','OTP','test'), error => {
    errorHandler(error, {}, res);
    assert.match(body.message,/Test mode/);
    assert.doesNotMatch(body.message,/private/);
    return true;
  });
  global.fetch.mock.mockImplementation(async () => {throw Error('internal detail');});
  await assert.rejects(mail.send('client@example.test','OTP','test'), /Could not reach/);
  errorHandler(new Error('internal detail'), {}, res);
  assert.equal(body.message, 'Server error. Please try again.');
});

test('Brevo sends registration and resend codes to different customer domains', async t => {
  setup(t);
  process.env.BREVO_API_KEY='brevo-fixture';
  process.env.BREVO_SENDER_EMAIL='office@example.test';
  t.after(() => {
    delete process.env.BREVO_API_KEY;
    delete process.env.BREVO_SENDER_EMAIL;
  });
  global.fetch.mock.mockImplementation(async () => Response.json({messageId:'accepted'}, {status:201}));
  const check = t.mock.method(mail,'checkOtpDelivery',async () => {});
  for (const email of ['one@gmail.com','two@outlook.com','three@company.test']) {
    const user={email,save:async()=>{}};
    for (let i=0;i<2;i++) {
      await otp.generateAndSaveOtp(user);
      const [url,options]=global.fetch.mock.calls.at(-1).arguments;
      assert.equal(url,'https://api.brevo.com/v3/smtp/email');
      assert.equal(options.headers['api-key'],'brevo-fixture');
      assert.equal(options.headers.Authorization,undefined);
      const payload=JSON.parse(options.body);
      assert.deepEqual(payload.to,[{email}]);
      assert.equal(payload.sender.email,'office@example.test');
      assert.ok(otp.verifyOtp(user,payload.textContent.match(/\d{6}/)[0]));
    }
  }
  assert.equal(check.mock.calls.length,6);
  delete process.env.BREVO_API_KEY;
  await assert.rejects(mail.send('user@example.test','OTP','code'), /incomplete/);
  assert.equal(global.fetch.mock.calls.length,6);
});

test('Brevo delivery report matches only the requested OTP message', async t => {
  setup(t);
  const report = t.mock.method(global,'fetch',async () => Response.json({events:[
    {messageId:'<other>',event:'delivered'}, {messageId:'<otp>',event:'blocked'}
  ]}));
  await assert.rejects(mail.checkOtpDelivery('<otp>'), /blocked/);
  assert.equal(new URL(report.mock.calls[0].arguments[0]).searchParams.get('messageId'),'<otp>');
  await mail.checkOtpDelivery('<other>');
  report.mock.mockImplementation(async () => new Response('',{status:503}));
  await mail.checkOtpDelivery('<otp>');
});
