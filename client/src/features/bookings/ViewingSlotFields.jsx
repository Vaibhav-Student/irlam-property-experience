import { useState } from 'react';
import useResource from '../../shared/services/useResource';
import { branchToday } from '../../shared/utils/bookingTime';

function Times({ property, day, current }) {
  const { data, error, reload } = useResource('/viewings/availability?' + new URLSearchParams({property,date:day}));
  const slots = data?.slots || [];
  const [selected,setSelected] = useState(current || '');
  const prompt = error ? 'Times unavailable' : !data ? 'Loading times...' :
    data.closed ? 'Closed on Sunday' : slots.length ? 'Choose a time' : 'No slots left on this date';
  return <div>
    <label>Preferred time (IST)
      <select name="preferredTimeSlot" required value={selected === current || slots.includes(selected) ? selected : ''} onChange={e=>setSelected(e.target.value)}>
        {current && <option value={current}>{current} (current)</option>}
        <option disabled value="">{prompt}</option>
        {slots.filter(time => time !== current).map(time => <option key={time} value={time}>{time}</option>)}
      </select>
    </label>
    {error && <p role="alert">{error}</p>}
    {!error && data && !slots.length && <p role="status">{prompt}. Choose another date.</p>}
    <button type="button" onClick={reload}>{error ? 'Retry' : 'Refresh times'}</button>
  </div>;
}

export default function ViewingSlotFields({ property, existing }) {
  const original = existing?.preferredDate?.slice(0,10);
  const [day,setDay] = useState(original || '');
  const current = day === original ? existing?.preferredTimeSlot : '';
  const today = branchToday();
  return <>
    <label>Date
      <input type="date" name="preferredDate" min={current && day < today ? day : today}
        value={day} onChange={event => setDay(event.target.value)} required />
    </label>
    {property && day && day >= today ?
      <Times key={property + day} property={property} day={day} current={current} /> :
      <label>Preferred time (IST)
        <select name="preferredTimeSlot" required defaultValue={current || ''}>
          <option value={current || ''}>{current || 'Select a property and date first'}</option>
        </select>
      </label>}
    <small>30-minute viewings, Monday to Saturday, 10:00 to 19:00 IST. Reservations require agency confirmation.</small>
  </>;
}
