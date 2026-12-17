import ViewingSlotFields from '../bookings/ViewingSlotFields';
import { useUnsavedChanges } from './adminData';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { apiErrorMessage } from '../../shared/services/api';
import { propertyImage } from '../../shared/utils/propertyImages';
import { useAdminData } from './adminData';
import { RequestState } from './AdminPage';
import { label, nameOf } from './resources';

function ListingPicker() {
  const request = useAdminData('properties');
  return <RequestState request={request}>{rows =>
    <select name="property" defaultValue="">
      <option value="">Select a listing</option>
      {rows.filter(row => row.status !== 'Draft').map(row =>
        <option key={row._id} value={row._id}>{row.title} · {row.address?.postcode}</option>)}
    </select>}
  </RequestState>;
}

function Field({ name, type, value }) {
  const props = { name, defaultValue: value ?? '' };
  if (Array.isArray(type)) return <select {...props} required>{type.map(v => <option key={v}>{v}</option>)}</select>;
  if (type === 'password') return <input type="password" name={name} minLength={8} maxLength={256} autoComplete="new-password" required />;
  if (type === 'checkbox') return <input type="checkbox" name={name} defaultChecked={!!value} />;
  if (type === 'textarea') return <textarea {...props} rows={name === 'body' ? 10 : 4} />;
  if (type === 'listing') return <ListingPicker />;
  if (type === 'file') return <input type="file" name={name} accept="image/jpeg,image/png,image/webp,image/gif,image/avif" />;
  if (type === 'date') return <input type="date" name={name} defaultValue={value?.slice(0, 10)} required={false} />;
  if (type === 'rating') return <input {...props} type="number" min="1" max="5" required />;
  return <input {...props} type={type === 'required' ? 'text' : type} min="0" required={['required','email'].includes(type)} />;
}

function details(row) {
  return {
    reference: row._id, submitted: row.createdAt && new Date(row.createdAt).toLocaleString(),
    property: row.property?.title, contact: row.customer?.name || row.guestDetails?.name || row.ownerName || row.name,
    email: row.email || row.customer?.email || row.guestDetails?.email,
    phone: row.phone || row.customer?.phone || row.guestDetails?.phone,
    address: typeof row.address === 'string' ? row.address + ' ' + row.postcode : null,
    type: row.valuationType || row.enquiryType, subject: row.subject, message: row.message, notes: row.notes,
    savedProperties: row.savedProperties?.map(p => p.title).join(', '),
  };
}

export default function RecordEditor({ resource, row, processing }) {
  const [listing,setListing] = useState('');
  const { markDirty } = useUnsavedChanges();
  const { api: endpoint, type, list } = resource;
  const fields = { ...(row._id ? resource.fields : resource.createFields || resource.fields) };
  if (endpoint === 'users' && !row._id) {
    delete fields.isActive;
    delete fields.isVerified;
    fields.password = 'password';
  }
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const url = '/admin/' + endpoint + (row._id ? '/' + row._id : '');
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {};
    for (const [key, kind] of Object.entries(fields)) {
      if (kind === 'file') continue;
      let value = kind === 'checkbox' ? form.has(key) : form.get(key)?.trim();
      if (kind === 'password') value = form.get(key);
      if (kind === 'required' && !value) return setError(label(key) + ' is required.');
      if (['date','number','rating'].includes(kind) && !value) value = null;
      if (key.startsWith('address.')) {
        body.address ??= {};
        body.address[key.split('.')[1]] = value;
      } else body[key] = value;
    }
    if (!row._id && (endpoint === 'viewings' || body.enquiryType === 'Property') && !body.property) {
      return setError('Select a property first.');
    }
    if (!row._id && endpoint === 'viewings') {
      body.guestDetails = { name: body.name, email: body.email, phone: body.phone };
      delete body.name;
      delete body.email;
      delete body.phone;
    }
    if (endpoint === 'viewings' && !body.preferredDate) return setError('Choose a viewing date.');
    if (body.status === 'Replied' && !body.adminReply) return setError('Enter your reply.');
    if (body.role && (body.role !== row.role || (!body.isActive && row.isActive) || (!row._id && body.role === 'admin')) &&
        !window.confirm('Set account access for ' + body.name + '?')) return;
    if (type) body.contentType = type;
    let payload = body;
    const file = form.get('coverImage');
    if (file?.size) {
      payload = new FormData();
      for (const [key, value] of Object.entries(body)) payload.append(key, value ?? '');
      payload.append('coverImage', file);
    }
    await save(() => row._id ? api.put(url, payload) : api.post(url, payload), 'Saved successfully.');
  }
  async function save(action, message) {
    setBusy(true);
    setError('');
    try {
      await action();
      navigate(list, { replace: true, state: { message } });
    } catch (err) {
      setError(apiErrorMessage(err, 'Unable to save changes.'));
      setBusy(false);
    }
  }
  return <section>
    <div className="tools"><h2>{row._id ? nameOf(row) : 'New entry'}</h2>
      {row._id && endpoint === 'valuations' && !processing && <Link to={'/valuation-processing-screen?id=' + row._id}>Process valuation</Link>}
    </div>
    {row._id && <dl>{Object.entries(details(row)).filter(([key,v]) => v && !fields[key]).map(([key,v]) =>
      <div key={key}><dt>{label(key)}</dt><dd>{v}</dd></div>)}</dl>}
    {row.coverImage && <img width="200" src={propertyImage({ images: [row.coverImage] })} alt="Current cover" />}
    {row._id && endpoint === 'enquiries' && <p>Replies appear in the customer's enquiry history. Saving a reply also requests an email notification.</p>}
    <form onChangeCapture={markDirty} onChange={event => {
      if (event.target.name === 'property') setListing(event.target.value);
    }} onSubmit={submit}>
      <h2>{resource.role ? 'Account details' : type ? 'Content and publication' : 'Request details'}</h2>
      <div className="fields">{Object.entries(fields).map(([key,kind]) =>
        endpoint === 'viewings' && key === 'preferredDate' ?
          <ViewingSlotFields key={key} property={row.property?._id || listing} existing={row} /> :
        endpoint === 'viewings' && key === 'preferredTimeSlot' ? null :
        <label key={key} className={kind === 'textarea' ? 'wide' : ''}>
          {label(key)}{['required','email','rating'].includes(kind) && ' *'}{key === 'highlights' && ' (comma separated)'}
          <Field name={key} type={kind} value={key === 'highlights' ? row.highlights?.join(', ') : key.split('.').reduce((v,k) => v?.[k],row)} />
        </label>)}</div>
      {error && <p role="alert">{error}</p>}
      <div className="tools">
        <button className="primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        <Link to={list}>Cancel</Link>
        {row._id && <button type="button" className="danger" disabled={busy} onClick={() => {
          if (window.confirm('Permanently delete ' + nameOf(row) + '?')) save(() => api.delete(url), 'Record deleted.');
        }}>Delete</button>}
      </div>
    </form>
  </section>;
}
