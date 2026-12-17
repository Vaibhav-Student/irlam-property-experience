// Opt-in integration test. Never load the application's dotenv file or use MONGO_URI.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const mongoose = require('mongoose');
const express = require('express');

test('MongoDB persistence across admin and customer requests', {
  skip: !process.env.ADMIN_TEST_MONGO_URI && 'Set ADMIN_TEST_MONGO_URI to an isolated test server',
}, async t => {
  const dbName = 'irlam_admin_test_' + randomBytes(12).toString('hex');
  process.env.JWT_SECRET = randomBytes(48).toString('hex');
  await mongoose.connect(process.env.ADMIN_TEST_MONGO_URI, {
    dbName, serverSelectionTimeoutMS: 5000, autoIndex: false, autoCreate: false,
  });
  t.after(() => mongoose.disconnect());
  assert.equal(mongoose.connection.name, dbName);
  assert.deepEqual(await mongoose.connection.db.listCollections().toArray(), []);
  const app = express();
  app.use(express.json());
  app.use('/auth', require('../src/modules/auth/authRoutes'));
  app.use('/admin', require('../src/modules/admin/adminRoutes'));
  app.use('/properties', require('../src/modules/properties/propertyRoutes'));
  app.use('/content', require('../src/modules/content/contentRoutes'));
  app.use('/valuations',require('../src/modules/bookings/valuationRoutes'));
  app.use('/viewings',require('../src/modules/bookings/viewingRoutes'));
  app.use('/enquiries', require('../src/modules/bookings/enquiryRoutes'));
  app.use(require('../src/middleware/errorMiddleware').errorHandler);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const models = Object.values(mongoose.models);
  t.after(async () => {
    if (mongoose.connection.name !== dbName) throw new Error('Unexpected test database');
    for (const model of models) await model.collection.deleteMany({});
  });
  for (const model of models) await model.createIndexes();

  const email = 'admin@example.test';
  const password = randomBytes(24).toString('hex');
  await mongoose.model('User').create({ role:'admin', email, password, name:'Test admin' });
  async function call(path, method, body, token, expected = 200) {
    const response = await fetch('http://127.0.0.1:' + server.address().port + path, {
      method, headers: { 'Content-Type':'application/json', Authorization: token ? 'Bearer ' + token : '' },
      body: body && JSON.stringify(body),
    });
    const result = await response.json();
    assert.equal(response.status, expected, path + ' ' + result.message);
    return result;
  }
  const { token } = await call('/auth/login','POST',{email,password});
  const customer = { email:'customer@example.test', password, name:'Test account', role:'customer' };
  await call('/admin/users','POST',customer,token,201);
  await call('/admin/users','POST',customer,token,409);
  const signedIn = await call('/auth/login','POST',customer);
  await call('/admin/stats','GET',null,signedIn.token,403);
  const enquiry = await call('/enquiries','POST',{message:'Request'},signedIn.token,201);
  await call('/admin/enquiries/' + enquiry.data._id,'PUT',{status:'Replied',adminReply:' '},token,400);
  await call('/admin/enquiries/' + enquiry.data._id,'PUT',{status:'Replied',adminReply:'Answer'},token);
  assert.equal((await call('/enquiries/my','GET',null,signedIn.token)).data[0].adminReply,'Answer');
  const listing = { title:'Home', description:'Example', listingType:'residential-sale', propertyType:'Apartment',
    status:'Draft', address:{area:'Irlam',city:'Manchester'}, price:500, location:{type:'Point',coordinates:[-2,53]} };
  const created = await call('/admin/properties','POST',listing,token,201);
  const path = '/properties/' + created.data._id;
  await call(path,'GET',null,null,404);
  assert.deepEqual((await call('/properties/areas','GET')).data,[]);
  await call('/admin' + path,'PUT',{status:'Available'},token);
  assert.deepEqual((await call('/properties/areas','GET')).data,['Irlam']);
  assert.equal((await call('/properties?area=irlam&exactArea=1','GET')).data[0]._id,created.data._id);
  assert.equal((await call(path,'GET')).data.title,'Home');
  const valuation = await call('/valuations','POST',{address:'Test Street',postcode:'380054',
    phone:'1234567890',valuationType:'Both',preferredDate:'2035-02-01'},signedIn.token,201);
  const valuationPath = '/admin/valuations/'+valuation.data._id;
  await call(valuationPath,'PUT',{status:'Scheduled',estimatedValueMin:null,estimatedValueMax:null},token);
  const estimates = await call('/valuations/my','GET',null,signedIn.token);
  assert.equal(estimates.data[0]._id,valuation.data._id);
  assert.equal(estimates.data[0].status,'Scheduled');
  assert.equal(estimates.data[0].estimatedValueMin,null);
  await call(valuationPath,'DELETE',null,token);
  const appointment = await call('/viewings','POST',{property:created.data._id,
    preferredDate:'2035-02-01',preferredTimeSlot:'10:00'},signedIn.token,201);
  const appointmentPath = '/admin/viewings/'+appointment.data._id;
  await call(appointmentPath,'PUT',{status:'Confirmed',adminNotes:'Internal only'},token);
  const history = await call('/viewings/my','GET',null,signedIn.token);
  assert.equal(history.data[0]._id,appointment.data._id);
  assert.equal(history.data[0].status,'Confirmed');
  assert.equal(history.data[0].adminNotes,undefined);
  await call(appointmentPath,'DELETE',null,token);
  const attempts = await Promise.all(['one','two'].map(name => fetch(
    'http://127.0.0.1:' + server.address().port + '/viewings', {
      method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({property:created.data._id,preferredDate:'2035-02-01',preferredTimeSlot:'11:30',
        guestDetails:{name,email:name+'@example.test',phone:'1234567890'}}),
    })));
  assert.deepEqual(attempts.map(r=>r.status).sort(),[201,409]);
  const booked = await attempts.find(r=>r.status===201).json();
  await call('/admin/viewings/'+booked.data._id,'DELETE',null,token);
  await call('/admin' + path,'PUT',{status:'Sold'},token);
  assert.deepEqual((await call('/properties/areas','GET')).data,[]);
  const report = await call('/admin/stats','GET',null,token);
  assert.equal(report.data.monthly.at(-1).sales,1);
  assert.equal(report.data.kpis.soldProperties,1);
  await call('/admin' + path,'DELETE',null,token);
  const entry = await call('/admin/content','POST',{title:'Question',body:'Answer',contentType:'faq',isPublished:true},token,201);
  assert.equal((await call('/content/faq','GET')).data.length,1);
  await call('/admin/content/' + entry.data._id,'PUT',{isPublished:false},token);
  assert.equal((await call('/content/faq','GET')).data.length,0);
});
