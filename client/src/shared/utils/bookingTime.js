const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function branchToday() {
  return clock.format(new Date()).slice(0,10);
}

export function viewingHasPassed({ preferredDate, preferredTimeSlot }) {
  return preferredDate + ' ' + preferredTimeSlot <= clock.format(new Date());
}
