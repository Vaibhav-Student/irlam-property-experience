import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminPage, { RequestState } from './AdminPage';
import { useAdminData } from './adminData';
import { nameOf } from './resources';

export default function ViewingCalendar() {
  const [date, setDate] = useState(() => new Date());
  const request = useAdminData('viewings');
  const year = date.getFullYear();
  const month = date.getMonth();
  const start = new Date(year,month,1).getDay();
  const days = new Date(year,month+1,0).getDate();
  return <AdminPage title="Viewing calendar" description="Select a booking to review its details or reschedule." actions={<Link className="action" to="/admin-viewing-requests">All requests</Link>}>
    <section><div className="tools">
      <button onClick={() => setDate(new Date(year,month-1,1))}>Previous</button>
      <h2>{date.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h2>
      <button onClick={() => setDate(new Date())}>Today</button>
      <button onClick={() => setDate(new Date(year,month+1,1))}>Next</button>
    </div>
    <RequestState request={request}>{rows => <div className="calendar">
      {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <b key={d}>{d}</b>)}
      {Array.from({ length: days }, (_,i) => {
        const day = new Date(Date.UTC(year,month,i+1)).toISOString().slice(0,10);
        return <div aria-current={new Date(year,month,i+1).toDateString() === new Date().toDateString() ? 'date' : undefined} key={day} style={i === 0 ? { gridColumnStart: start+1 } : undefined}>
          {i+1}{rows.filter(r => r.preferredDate?.startsWith(day)).map(row =>
            <Link key={row._id} to={'/admin-viewing-details?id=' + row._id}>
              {row.preferredTimeSlot} · {nameOf(row)} · {row.status}
            </Link>)}
        </div>;
      })}
    </div>}</RequestState></section>
  </AdminPage>;
}
