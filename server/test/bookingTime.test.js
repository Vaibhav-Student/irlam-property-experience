const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validDay, futureViewing } = require('../src/modules/bookings/bookingTime');
const now = new Date('2026-12-16T19:30:00Z'); // 01:00 on 17 December in India

test('Branch calendar uses the local date at midnight', () => {
  assert.equal(validDay('2026-12-16', now), false);
  assert.equal(validDay('2026-12-17', now), true);
  assert.equal(validDay('2027-02-29', now), false);
  assert.equal(validDay('2028-02-29', now), true);
});
test('Only future appointment times are accepted', () => {
  for (const time of ['00:59','01:00','24:00','22:60',null,'9 am','']) {
    assert.equal(futureViewing('2026-12-17', time, now), false);
  }
  assert.equal(futureViewing('2026-12-17', '01:01', now), true);
  assert.equal(futureViewing('2026-12-18', '00:00', now), true);
});
test('Buyer enquiries are supported separately from mortgage referrals', async () => {
  const Enquiry = require('../src/modules/bookings/Enquiry');
  for (const enquiryType of ['Buyer','Mortgage']) {
    await new Enquiry({name:'Test',email:'test@example.test',message:'Viewing',enquiryType}).validate();
  }
});
