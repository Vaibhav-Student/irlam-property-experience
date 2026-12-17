const mail = require('./email');
const User = require('../modules/users/User');
const Viewing = require('../modules/bookings/Viewing');
const { setTimeout: pause } = require('node:timers/promises');

function page(path) {
  const origin = process.env.CLIENT_ORIGIN?.split(',')[0]?.trim();
  return origin ? origin.replace(/\/$/, '') + path : 'Open the Irlam Property website.';
}

async function broadcast(preference, subject, text, filter = {}) {
  if (!mail.configured()) return;
  try {
    const query = { ...filter, isActive:true, isVerified:true, ['preferences.' + preference]:true };
    for await (const user of User.find(query).select('email').lean().cursor()) {
      await mail.notify(user.email, subject, text + '\n\nManage email preferences: ' + page('/account-settings'));
      await pause(1100);
    }
  } catch {
    console.warn('[mail] Could not finish subscriber notifications.');
  }
}

function listing(property, previous) {
  if (!['Available','Under Offer'].includes(property.status)) return;
  const text = property.title + '\n' + page('/property/' + property._id);
  if (!previous || previous.status === 'Draft') {
    return broadcast('listings', 'New property listing', text);
  }
  if (property.price < previous.price) {
    return broadcast('priceChanges', 'Price reduced for a saved property', text, {savedProperties:property._id});
  }
}

function newsletter(content) {
  if (content.contentType === 'blog' && content.isPublished && /^(local market|market update)$/i.test(content.category?.trim())) {
    return broadcast('newsletter', 'Local market update', content.title + '\n' + page('/blog-article-details?slug=' + encodeURIComponent(content.slug)));
  }
}

async function reminders(now = new Date()) {
  const start = new Date(now);
  start.setUTCHours(24,0,0,0);
  const date = start.toISOString().slice(0,10);
  const filter = {status:'Confirmed', preferredDate:{$gte:start,$lt:new Date(+start+86400000)}, reminderDate:{$ne:date}};
  const rows = Viewing.find(filter).populate('customer','email preferences isActive isVerified').cursor();
  for await (const row of rows) {
    const user = row.customer;
    if (!user?.isActive || !user.isVerified || !user.preferences?.viewings) continue;
    try {
      await mail.send(user.email, 'Viewing tomorrow', date + ' at ' + row.preferredTimeSlot + '\n' + page('/viewing-request-details?id=' + row._id),
        'viewing-' + row._id + '-' + date);
      await Viewing.updateOne({_id:row._id, ...filter}, {$set:{reminderDate:date}});
    } catch {
      console.warn('[mail] Viewing reminder failed. Will retry on the next check.');
    }
    await pause(1100);
  }
}

function startReminders() {
  if (!mail.configured()) return;
  const run = () => reminders().catch(() => console.warn('[mail] Reminder check failed.'));
  run();
  setInterval(run, 3600000).unref();
}

module.exports = { listing, newsletter, startReminders, reminders };
