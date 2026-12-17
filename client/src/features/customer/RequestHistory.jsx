import ViewingSlotFields from '../bookings/ViewingSlotFields';
import { viewingHasPassed } from '../../shared/utils/bookingTime';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import CustomerPage, { LoadState } from '../../shared/components/CustomerPage';
import useResource from '../../shared/services/useResource';
import api, { apiErrorMessage } from '../../shared/services/api';

const destinations = { enquiries:'/enquiry-history', viewings:'/viewing-request-tracking', valuations:'/my-valuations' };

export default function RequestHistory({ type }) {
  const [params] = useSearchParams();
  const id = params.get('id');
  const request = useResource('/' + type + '/my');
  const [editing,setEditing] = useState('');
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState(null);
  const {state} = useLocation();
  const [search,setSearch] = useState(id ? '' : state?.search || '');
  const [status,setStatus] = useState(id ? '' : state?.status || '');
  async function change(row,fields) {
    if (!fields && !window.confirm('Cancel this viewing?')) return;
    if (fields && viewingHasPassed(fields)) {
      setNotice({role:'alert',text:'Choose a future time in India Standard Time.'});
      return;
    }
    setBusy(true);
    try {
      const path = '/viewings/' + row._id + (fields ? '/reschedule' : '/cancel');
      const { data } = await api.put(path,fields);
      setEditing('');
      setNotice({role:'status',text:data.message});
      setStatus('');
      request.reload();
    } catch(err) {
      setNotice({role:'alert',text:apiErrorMessage(err,'Unable to update the booking.')});
    } finally { setBusy(false); }
  }
  const actions = <nav className="co-tabs" aria-label="My requests">
    <Link aria-current={destinations[type]==='/enquiry-history' ? 'page' : undefined} to="/enquiry-history">Enquiries</Link>
    <Link aria-current={destinations[type]==='/viewing-request-tracking' ? 'page' : undefined} to="/viewing-request-tracking">Viewings</Link>
    <Link aria-current={destinations[type]==='/my-valuations' ? 'page' : undefined} to="/my-valuations">Valuations</Link>
    <button type="button" disabled={busy || !!editing} onClick={request.reload}>Refresh</button>
  </nav>;
  return <CustomerPage title={id ? ({viewings:'Viewing details',enquiries:'Enquiry details',valuations:'Valuation details'})[type] : 'My '+type} description={id ? undefined : 'Search your requests and track updates from the agency.'} actions={actions}>
    {notice && <p role={notice.role}>{notice.text}</p>}
    <LoadState request={request}>{data => {
      const rows = data.filter(row => id ? row._id === id : (!status || status === row.status) &&
        [row.property?.title,row.address,row.subject,row.message,row._id,row.adminReply,row.enquiryType,row.preferredDate]
          .join(' ').toLowerCase().includes(search.trim().toLowerCase()));
      return <>
        {!id && <div className="customer-form cp-grid co-filters">
          <input aria-label="Search requests" placeholder="Search requests" value={search} onChange={e=>setSearch(e.target.value)} />
          <select aria-label="Status" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {[...new Set(data.map(row=>row.status))].map(value => <option key={value}>{value}</option>)}
          </select>
          <span aria-live="polite">{rows.length} of {data.length} {data.length === 1 ? 'request' : 'requests'}</span>
        </div>}
        {!rows.length && <div className="cp-panel">No requests found. {search || status ? <button onClick={()=>{setSearch('');setStatus('');}}>Clear filters</button> :
          <Link to={id ? destinations[type] : ({enquiries:'/contact-us',viewings:'/book-a-viewing',valuations:'/property-valuation-request'})[type]}>{id ? 'Back to requests' : 'Start a request'}</Link>}</div>}
        {rows.map(row => <article className="cp-panel co-request" key={row._id}>
          <div className="cp-actions">
            <h2>{row.property?.title || row.subject || row.address || row.enquiryType || 'Viewing'}</h2>
            <span className="cp-tag" data-status={row.status}>{row.status}</span>
          </div>
          <p className="co-note">Reference {row._id}{row.createdAt && ' · '+row.createdAt.slice(0,10)}</p>
          {row.property?._id && <Link to={'/property/'+row.property._id}>View property</Link>}
          {(row.preferredDate || row.valuationType || row.viewingType || row.preferredTimeSlot) &&
            <p className="co-time">{[row.preferredDate?.slice(0,10),row.preferredTimeSlot && row.preferredTimeSlot + " IST",row.viewingType || row.valuationType].filter(Boolean).join(' · ')}</p>}
          <p className="whitespace-pre-wrap">{row.message}</p>
          {row.adminReply && <p className="whitespace-pre-wrap co-reply"><b>Agency reply</b> {row.adminReply}</p>}
          {type === 'valuations' && row.assignedAgent && <p>Assigned agent: {row.assignedAgent}</p>}
          {row.estimatedMonthlyRent != null && <p>Monthly rent estimate · {row.estimatedMonthlyRent}</p>}
          {(row.estimatedValueMin != null || row.estimatedValueMax != null) && <p>Estimate · {[row.estimatedValueMin,row.estimatedValueMax].filter(v=>v!=null).join(' – ')}</p>}
          {type === 'viewings' && !['Completed','Cancelled'].includes(row.status) &&
            (editing === row._id ? <form className="customer-form my-4" onSubmit={e=>{
              e.preventDefault();
              change(row,Object.fromEntries(new FormData(e.currentTarget)));
            }}>
              <div className="cp-grid">
                <ViewingSlotFields property={row.property?._id} />
              </div>
              <button className="cp-primary" disabled={busy}>Request new time</button>
              <button type="button" onClick={()=>setEditing('')}>Close</button>
            </form> : <div className="cp-actions">
              <button disabled={busy} onClick={()=>setEditing(row._id)}>Reschedule</button>
              <button className="co-danger" disabled={busy} onClick={()=>change(row)}>Cancel viewing</button>
            </div>)}
          {id ? <Link state={state} to={destinations[type]}>Back to list</Link> : <Link state={{search,status}} to={destinations[type]+'?id='+row._id}>View details</Link>}
        </article>)}
      </>;
    }}</LoadState>
  </CustomerPage>;
}
