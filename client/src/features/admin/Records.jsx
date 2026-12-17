import { Link, useLocation, useSearchParams } from 'react-router-dom';
import AdminPage, { RequestState } from './AdminPage';
import RecordEditor from './RecordEditor';
import { useAdminData, downloadCsv } from './adminData';
import { nameOf, stateOf, resources } from './resources';

function columns(row) {
  return [nameOf(row), row.property?.title || row.email || row.category || row.authorOrRole || '',
    stateOf(row), (row.preferredDate || row.createdAt)?.slice(0,10), row.preferredTimeSlot || row.enquiryType || row.valuationType || row.role || ''];
}

function RecordsList({ resource, rows }) {
  const [params, setParams] = useSearchParams();
  const search = params.get('q') || '';
  const status = params.get('status') || '';
  const sort = params.get('sort') || 'Newest';
  function update(key, value) {
    const next = new URLSearchParams(params);
    next.delete('page');
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const counts = new Map();
  for (const row of rows) {
    const value = stateOf(row);
    counts.set(value,(counts.get(value) || 0) + 1);
  }
  const filtered = rows.filter(row => (!status || stateOf(row) === status) &&
    (!search.trim() || JSON.stringify(row).toLowerCase().includes(search.trim().toLowerCase())));
  filtered.sort((a,b) => {
    if (sort === 'Name') return nameOf(a).localeCompare(nameOf(b));
    if (sort === 'Order') return a.order - b.order;
    if (sort === 'Scheduled') return (a.preferredDate || 'z').localeCompare(b.preferredDate || 'z');
    return (sort === 'Newest' ? -1 : 1) * a.createdAt.localeCompare(b.createdAt);
  });
  const pages = Math.max(1, Math.ceil(filtered.length / 10));
  const page = Math.min(pages, Math.max(1, parseInt(params.get('page'),10) || 1));
  const setPage = value => update('page', value);
  const headings = ['Name / title', resource.role ? 'Email' : resource.type ? 'Category / author' : 'Property / contact', 'Status', 'Date', resource.role ? 'Role' : 'Type / slot'];
  return <section className="records">
    <div className="record-summary">
      <strong>{rows.length} {rows.length === 1 ? 'entry' : 'entries'}</strong>
      {[...counts.keys()].map(value => <button key={value} aria-pressed={status===value}
        onClick={()=>update('status',status===value ? '' : value)}>
        {value} <b>{counts.get(value)}</b>
      </button>)}
    </div>
    <div className="tools">
      <input type="search" aria-label="Search" placeholder="Search records" value={search} onChange={e => { update('q', e.target.value); }} />
      <select aria-label="Status" value={status} onChange={e => { update('status', e.target.value); }}>
        <option value="">All statuses</option>{[...counts.keys()].map(v => <option key={v}>{v}</option>)}
      </select>
      <select aria-label="Sort" value={sort} onChange={e => { update('sort', e.target.value); }}>
        <option>Newest</option><option>Oldest</option><option>Name</option>
        {resource.type && <option>Order</option>}{resource.fields.preferredDate && <option>Scheduled</option>}
      </select>
      <button disabled={!filtered.length} onClick={() => downloadCsv(resource.title, [headings,...filtered.map(columns)])}>Export CSV</button>
    </div>
    {!filtered.length ? <div className="empty-records"><p>No matching records.</p>
      {(search || status) && <button onClick={()=>setParams({})}>Clear filters</button>}
    </div> : <div className="record-scroll"><table aria-label={resource.title}>
      <thead><tr>{headings.map(h => <th key={h}>{h}</th>)}<th>Action</th></tr></thead>
      <tbody>{filtered.slice((page-1)*10,page*10).map(row => <tr key={row._id}>
        {columns(row).map((v,i) => <td key={headings[i]} data-label={headings[i]}>{i === 0 && resource.role ? <div className="person">
          <span className="row-avatar" aria-hidden="true">{v.slice(0,1).toUpperCase()}</span>
          <div>{v}<small>{row.isVerified ? 'Verified' : 'Unverified'}</small></div>
        </div> : i === 2 ? <span className="row-status" data-status={v}>{v}</span> : v || '—'}</td>)}
        <td><Link state={{ listSearch: params.toString() }} to={(resource.detail || resource.list) + '?id=' + row._id}>View / edit</Link></td>
      </tr>)}</tbody></table></div>}
    <div className="tools"><span aria-live="polite">{filtered.length} {filtered.length === 1 ? 'record' : 'records'} · Page {page} of {pages}</span>
      <button disabled={page === 1} onClick={() => setPage(page-1)}>Previous</button>
      <button disabled={page >= pages} onClick={() => setPage(page+1)}>Next</button>
    </div>
  </section>;
}

export default function Records({ kind, create = false, processing = false }) {
  const resource = resources[kind];
  const [params] = useSearchParams();
  const location = useLocation();
  const id = params.get('id');
  const canCreate = resource.type || resource.role || resource.createFields;
  const adding = canCreate && (create || id === 'new');
  const filter = resource.type ? '?contentType=' + resource.type : resource.role ? '?role=' + resource.role : '';
  const valid = !id || /^[a-f\d]{24}$/i.test(id);
  const request = useAdminData(adding || !valid ? null : resource.api + (id ? '/' + id : filter));
  const listSearch = location.state?.listSearch;
  const list = listSearch ? resource.list + '?' + listSearch : resource.list;
  const action = adding || id ? <Link className="action" to={list}>Back to list</Link>
    : <div className="tools">
      <button type="button" onClick={request.reload}>Refresh</button>
      {canCreate && <Link className="action primary" to={resource.add || '?id=new'}>Add entry</Link>}
    </div>;
  return <AdminPage title={adding ? 'New entry' : resource.title} actions={action}
    description={adding || id ? resource.title : resource.role ? 'Manage profiles, verification and account access.' :
      resource.type ? 'Review drafts and control what appears on the website.' : 'Track requests, review details and update their status.'}>
    {location.state?.message && <p role="status">{location.state.message}</p>}
    {adding ? <RecordEditor resource={resource} row={{ role: resource.role, isPublished: false, order: 0 }} />
      : !valid ? <p role="alert">Invalid record ID.</p> : <RequestState request={request}>{data => {
        if (!id) return <RecordsList resource={resource} rows={data} />;
        if ((resource.type && resource.type !== data.contentType) || (resource.role && resource.role !== data.role)) {
          return <p role="alert">This record belongs to a different section.</p>;
        }
        return <RecordEditor key={id} resource={{ ...resource, list }} row={data} processing={processing} />;
      }}</RequestState>}
  </AdminPage>;
}
