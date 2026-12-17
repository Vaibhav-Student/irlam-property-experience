const mongoose = require('mongoose');
const Viewing = require('./Viewing');
const Property = require('../properties/Property');
const { validDay, futureViewing } = require('./bookingTime');

const active = ['Pending', 'Confirmed', 'Rescheduled'];
const conflict = 'That slot is already reserved. Please choose another time.';
const fail = (statusCode, message) => { throw Object.assign(new Error(message), { statusCode }); };
const pad = n => String(n).padStart(2, '0');
const times = Array.from({length:18}, (_, i) => pad(10 + Math.floor(i/2)) + (i%2 ? ':30' : ':00'));

function minutes(value) {
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
}

// Older records store ranges such as 13:00 - 13:45 and may have a non-midnight date.
function interval(value) {
  const [start,end] = value.split(/\s*[-\u2013\u2014]\s*/);
  const from = minutes(start);
  return [from, end ? minutes(end) : from + 30];
}

async function schedule(property, day, exclude) {
  if (!mongoose.isObjectIdOrHexString(property) || !validDay(day)) fail(400,'Choose a valid property and date.');
  const listing = await Property.findById(property);
  if (!listing || listing.status === 'Draft') fail(404, 'Property not found.');
  if (!['Available','Under Offer'].includes(listing.status)) fail(409,'This listing is unavailable for viewings.');
  const start = new Date(day);
  // Wait for the unique reservation index before accepting concurrent writes.
  if (Viewing.db.readyState === 1) await Viewing.init();
  const rows = await Viewing.find({
    property, status: { $in: active },
    preferredDate: { $gte:start, $lte:new Date(+start + 86400000 - 1) },
    ...(exclude ? { _id:{ $ne:exclude } } : {}),
  }).select('preferredTimeSlot').lean();
  const reserved = rows.map(row => interval(row.preferredTimeSlot));
  const free = ([from,to]) => !reserved.some(([a,b]) => from < b && a < to);
  const closed = start.getUTCDay() === 0;
  const slots = closed ? [] : times.filter(time => futureViewing(day,time) && free(interval(time)));
  return { slots, closed, free };
}

async function reserve(property, day, time, exclude, legacy = false) {
  if (typeof time !== 'string' || !futureViewing(day, legacy ? time.slice(0,5) : time)) {
    fail(400, 'Choose a future viewing time in IST.');
  }
  const { slots, closed, free } = await schedule(property, day, exclude);
  if (!legacy && (closed || !times.includes(time))) fail(400,'Choose a 30-minute slot Monday to Saturday, 10:00 to 19:00 IST.');
  if (legacy ? !free(interval(time)) : !slots.includes(time)) fail(409, conflict);
  return String(property).toLowerCase() + '/' + day + '/' + time.slice(0,5);
}

module.exports = { schedule, reserve, active, conflict };
