import ViewingSlotFields from './ViewingSlotFields';
import { viewingHasPassed } from '../../shared/utils/bookingTime';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import api, { apiErrorMessage } from '../../shared/services/api';
import { useAuth } from '../../shared/context/useAuth';

export default function PropertyRequest({ property, type, close }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState('');
  const [done,setDone] = useState(false);
  const viewing = type === 'viewings';
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setNotice('');
    const { name,email,phone,...fields } = Object.fromEntries(new FormData(event.currentTarget));
    if (viewing && viewingHasPassed(fields)) {
      setNotice('Choose a future time in India Standard Time.');
      return;
    }
    setBusy(true);
    try {
      const contact = { name,email,phone };
      const body = viewing ? { ...fields, guestDetails: contact } : { ...fields, ...contact, enquiryType:'Property' };
      const { data } = await api.post('/' + type, { ...body, property });
      const row = data.data;
      if (viewing) {
        navigate('/viewing-request-confirmed', { state:{ receipt:{
          id:row._id, title:row.property?.title, date:row.preferredDate.slice(0,10), time:row.preferredTimeSlot,
        } } });
        return;
      }
      setNotice('Enquiry received. Reference ' + row._id);
      setDone(row._id);
    } catch (err) {
      setNotice(err.response?.status === 401 ? 'Your session expired. Sign in again or fill in your guest details.' :
        apiErrorMessage(err,'Request failed. Please retry.'));
    }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="customer-form grid gap-3 p-4 border rounded">
    {!done && <>
      {!user && <><input name="name" aria-label="Name" placeholder="Name" required /><input type="email" name="email" aria-label="Email" placeholder="Email" required />
        <input name="phone" aria-label="Phone" placeholder="Phone" required /></>}
      {viewing ? <>
        <ViewingSlotFields property={property} />
        <textarea name="notes" aria-label="Notes for the agent (optional)" placeholder="Notes for the agent (optional)" />
        <select aria-label="Viewing type" name="viewingType"><option>In-Person</option><option>Video Call</option></select>
      </> : <textarea name="message" aria-label="Your enquiry" placeholder="Your enquiry" required />}
      <button disabled={busy} className="cp-primary">{busy ? 'Sending…' : 'Send request'}</button>
    </>}
    {notice && <p role={done ? 'status' : 'alert'}>{notice}</p>}
    {done && user && <Link to={'/enquiry-history?id='+done}>View enquiry</Link>}<button type="button" onClick={close}>Close</button>
  </form>;
}
