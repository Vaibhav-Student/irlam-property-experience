const useBrevo = () => Boolean(process.env.BREVO_API_KEY || process.env.BREVO_SENDER_EMAIL);
const configured = () => useBrevo() || Boolean(process.env.RESEND_API_KEY || process.env.MAIL_FROM);
class DeliveryError extends Error {
  constructor(message = 'Email delivery is temporarily unavailable. Please try again later.') {
    super(message);
    this.status = 503;
  }
}

function deliveryFailure(provider, status, detail) {
  if (provider === 'Resend' && status === 403 && /only send testing emails|only send emails to your own/i.test(detail)) {
    return new DeliveryError('Test mode only allows delivery to the Resend account email. The site owner must verify a sending domain for other addresses.');
  }
  if (status === 429) return new DeliveryError('Email sending limit reached. Please wait before trying again.');
  if ([400,401,403,422].includes(status)) {
    return new DeliveryError('The email provider rejected this request. Ask the site owner to check the sender and email configuration.');
  }
  return new DeliveryError();
}

function validAddress(email) {
  return typeof email === 'string' && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email);
}

async function send(to, subject, text, key) {
  const { RESEND_API_KEY, MAIL_FROM, BREVO_API_KEY, BREVO_SENDER_EMAIL } = process.env;
  const brevo = useBrevo();
  const provider = brevo ? 'Brevo' : 'Resend';
  if (!validAddress(to)) throw new DeliveryError();
  if (brevo ? !BREVO_API_KEY || !validAddress(BREVO_SENDER_EMAIL) : !RESEND_API_KEY || !MAIL_FROM) {
    throw new DeliveryError('Email setup is incomplete. Please contact the site owner.');
  }
  const url = brevo ? 'https://api.brevo.com/v3/smtp/email' : 'https://api.resend.com/emails';
  const headers = brevo ? { 'api-key': BREVO_API_KEY } : { Authorization:'Bearer ' + RESEND_API_KEY };
  if (key && !brevo) headers['Idempotency-Key'] = key;
  const title = 'Irlam Property | ' + subject;
  const payload = brevo ? {
    sender:{name:'Irlam Property', email:BREVO_SENDER_EMAIL},
    to:[{email:to}], subject:title, textContent:text,
  } : {from:MAIL_FROM, to:[to], subject:title, text};
  try {
    const response = await fetch(url, {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(8000),
      headers:{...headers, 'Content-Type':'application/json'},
      body:JSON.stringify(payload),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !(brevo ? result?.messageId : result?.id)) {
      console.warn('[mail]', provider, 'rejected delivery, HTTP', response.status);
      throw deliveryFailure(provider, response.status, result?.message);
    }
    return brevo ? result.messageId : null;
  } catch (error) {
    if (error instanceof DeliveryError) throw error;
    console.warn('[mail] Unable to reach', provider);
    throw new DeliveryError('Could not reach the email service. Please try again shortly.');
  }
}

// Acceptance can precede a rejection by the receiving server.
async function checkOtpDelivery(messageId) {
  if (!messageId) return;
  const url = new URL('https://api.brevo.com/v3/smtp/statistics/events');
  url.searchParams.set('messageId',messageId);
  let events;
  try {
    const response = await fetch(url, {
      headers:{'api-key':process.env.BREVO_API_KEY},
      redirect:'error', signal:AbortSignal.timeout(2500),
    });
    if (!response.ok) return;
    events = (await response.json()).events;
  } catch {
    // A reporting outage should not invalidate an accepted OTP.
    return;
  }
  if (!Array.isArray(events)) return;
  const latest = events.filter(row => row.messageId === messageId)
    .map(row => String(row.event).toLowerCase().replace(/[^a-z]/g,''))
    .find(event => ['delivered','opened','blocked','hardbounce','hardbounces','invalid','error','spam','failed','rejected'].includes(event));
  if (!latest || latest === 'delivered' || latest === 'opened') return;
  console.warn('[mail] Brevo OTP delivery failed:',latest);
  throw new DeliveryError('Email delivery failed (' + latest + '). Check the email address or contact the agency to review the Brevo delivery log.');
}

// A failed receipt must never turn a saved request into a failed submission.
function notify(to, subject, text) {
  if (!configured() || !to) return;
  return send(to, subject, text).catch(() => console.warn('[mail] Delivery failed:', subject));
}

function request(kind, row, event, customerEmail, alertOffice = false) {
  const to = customerEmail || row.email || row.customer?.email || row.guestDetails?.email;
  const subject = kind + ' ' + event;
  const details = ['Reference: ' + row._id, 'Status: ' + row.status];
  if (kind === 'Viewing' && row.preferredDate && row.status !== 'Cancelled') {
    details.push('Date: ' + new Date(row.preferredDate).toISOString().slice(0,10));
    details.push('Time: ' + row.preferredTimeSlot);
  }
  if (kind === 'Enquiry' && row.adminReply) details.push('Agency reply: ' + row.adminReply);
  const text = details.join('\n');
  return Promise.all([notify(to, subject, text), alertOffice &&
    notify(process.env.MAIL_OFFICE, subject, 'Review this request in the admin dashboard.\n' + text)]);
}

function passwordChanged(user) {
  return notify(user.email, 'Password changed', 'Your password has changed. If you did not request this, contact the agency immediately.');
}

module.exports = { checkOtpDelivery, DeliveryError, configured, send, notify, request, passwordChanged };
