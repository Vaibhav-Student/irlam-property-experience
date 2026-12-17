import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useResource from '../../shared/services/useResource';
import { LoadState } from '../../shared/components/CustomerPage';
import { formatPrice } from '../../shared/utils/propertyImages';

export function PropertyPicker({ onSelect, exclude = [], available = false }) {
  const [query,setQuery] = useState('');
  const [page,setPage] = useState(1);
  const params = new URLSearchParams({keyword:query,page,limit:20});
  const request = useResource('/properties?' + params);
  return <section className="cp-panel customer-form">
    <h2>Choose a property</h2>
    <div className="cp-grid">
      <input type="search" aria-label="Find a listing" placeholder="Search by title, city, area or postcode"
        value={query} onChange={e => {setQuery(e.target.value); setPage(1);}} />
      <LoadState request={request}>{rows => {
        const options = rows.filter(row => !exclude.includes(row._id) &&
          (!available || ['Available','Under Offer'].includes(row.status)));
        return <select aria-label="Property" value="" onChange={e => onSelect(e.target.value)}>
          <option disabled value="">{options.length ? 'Choose a listing' : 'No matching listings on this page'}</option>
          {options.map(row => <option key={row._id} value={row._id}>{[row.title,row.address?.area,row.address?.city,formatPrice(row)].filter(Boolean).join(' · ')}</option>)}
        </select>;
      }}</LoadState>
    </div>
    {request.pagination?.pages > 1 && <div className="cp-actions">
      <button disabled={page===1} onClick={() => setPage(page-1)}>Previous</button>
      Page {page} of {request.pagination.pages}
      <button disabled={page>=request.pagination.pages} onClick={() => setPage(page+1)}>Next</button>
    </div>}
  </section>;
}

function Selected({ id, children }) {
  const request = useResource('/properties/compare?ids=' + encodeURIComponent(id));
  return <LoadState request={request}>{rows => rows.length ? children(rows[0]) : <p role="alert">This listing is unavailable.</p>}</LoadState>;
}

export default function ListingSelection({ children, available }) {
  const [params,setParams] = useSearchParams();
  const id = params.get('id');
  return <>
    <PropertyPicker available={available} onSelect={value => setParams({id:value})} />
    {id && <Selected key={id} id={id}>{children}</Selected>}
  </>;
}
