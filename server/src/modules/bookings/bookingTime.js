const branchClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

function validDay(day, now = new Date()) {
  if (typeof day !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(day)) return false;
  const date = new Date(day);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === day &&
    day >= branchClock.format(now).slice(0,10);
}

function futureViewing(day, time, now = new Date()) {
  return validDay(day, now) && typeof time === 'string' &&
    /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) &&
    day + ' ' + time > branchClock.format(now);
}

module.exports = { validDay, futureViewing };
