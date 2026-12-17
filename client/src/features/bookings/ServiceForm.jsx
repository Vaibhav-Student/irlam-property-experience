import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import '../../shared/styles/CustomerPage.css';

function payloadFor(kind, fields) {
  const { name,email,phone,address,postcode,propertyType,bedrooms,valuationType,preferredDate,
    subject,topic,message,...details } = fields;
  const notes = Object.entries(details).filter(([,v]) => v).map(([key,v]) => key + ': ' + v).join('\n');
  if (kind === 'Valuation' || kind === 'Sale') {
    return { endpoint:'/valuations', data:{ownerName:name,email,phone,address,postcode,propertyType,
      bedrooms:parseInt(bedrooms,10) || undefined,valuationType:valuationType || 'Sale',
      preferredDate:preferredDate || undefined,notes:[message,bedrooms?.includes('+') && 'Bedrooms: 5+',notes].filter(Boolean).join('\n')} };
  }
  const enquiryType = kind === 'Buyer' ? (fields['Mortgage consultation'] ? 'Mortgage' : 'Buyer')
    : kind === 'General' ? ({'Lettings & Management':'Let','Mortgage Referral':'Mortgage'}[topic] || 'General') : kind;
  const description = [message,topic,address,postcode,propertyType,bedrooms,notes].filter(Boolean).join('\n');
  return {endpoint:'/enquiries',data:{name,email,phone,enquiryType,
    subject:subject || topic || kind + ' services',message:description || 'Please contact me about ' + kind.toLowerCase() + ' services.'}};
}

export default function ServiceForm({ kind, children, ...props }) {
  const { user } = useAuth();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [receipt,setReceipt] = useState(null);
  const panel = useRef(null);
  useEffect(() => {
    if (receipt) panel.current?.focus();
  }, [receipt]);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = Object.fromEntries([...new FormData(event.currentTarget)].map(([k,v]) => [k,v.trim()]));
    if (!fields.name || !fields.email || (kind === 'General' && !fields.message)) {
      return setError('Complete all required fields.');
    }
    const {endpoint,data} = payloadFor(kind,fields);
    setBusy(true);
    setError('');
    try {
      const response = await api.post(endpoint,data);
      setReceipt({ id:response.data.data._id, path:endpoint === '/valuations' ? '/my-valuations' : '/enquiry-history' });
    } catch (err) {
      setError(err.response?.status === 401 ? 'Your session expired. Sign in again or submit as a guest.' :
        apiErrorMessage(err,'Your request could not be sent. Please try again.'));
    } finally {
      setBusy(false);
      panel.current?.scrollIntoView({block:'center'});
    }
  }
  if (receipt) return <div ref={panel} tabIndex={-1} className="cp-panel" role="status">
    <h2>Request received</h2><p>Reference {receipt.id}</p>
    {user && <Link className="underline" to={receipt.path+'?id='+receipt.id}>Track this request</Link>}
    <p><button className="cp-btn mt-4" onClick={() => setReceipt(null)}>Send another request</button></p>
  </div>;
  return <div ref={panel} className="min-w-0 co-service">
    <form {...props} onSubmit={submit} aria-busy={busy}>
      {children}
      {busy && <p role="status">Sending request…</p>}
      {error && <p className="text-red-700" role="alert">{error}</p>}
    </form>
  </div>;
}
