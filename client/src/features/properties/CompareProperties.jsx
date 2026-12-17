import { Link, useSearchParams } from 'react-router-dom';
import CustomerPage, { LoadState } from '../../shared/components/CustomerPage';
import useResource from '../../shared/services/useResource';
import { PropertyPicker } from './PropertyPicker';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';

const facts = {
  Price:formatPrice, Area:p => p.address?.area, Status:p => p.status, Type:p => p.propertyType,
  Bedrooms:p => p.bedrooms, Bathrooms:p => p.bathrooms, 'Size (sq ft)':p => p.areaSqFt,
  Tenure:p => p.tenure, EPC:p => p.epcRating, Features:p => p.features?.join(', '),
};

function Table({ids,change}) {
  const request = useResource('/properties/compare?ids=' + ids.join(','));
  return <LoadState request={request}>{rows => <section className="cp-panel">
    {rows.length < ids.length && <p role="alert">One or more listings are unavailable. <button onClick={() => change(rows.map(row=>row._id))}>Remove unavailable</button></p>}
    <table className="w-full"><thead><tr><th>Property</th>{rows.map(row => <th key={row._id}>
      <img src={propertyImage(row)} alt={row.title} className="w-full h-36 object-cover rounded mb-3" />
      <Link to={'/property/'+row._id}>{row.title}</Link>
      <div className="mt-3"><button onClick={() => change(ids.filter(id => id !== row._id))}>Remove</button></div>
    </th>)}</tr></thead>
    <tbody>{Object.entries(facts).map(([label,get]) => <tr key={label}><th>{label}</th>
      {rows.map(row => <td key={row._id}>{get(row) ?? '—'}</td>)}</tr>)}</tbody></table>
  </section>}</LoadState>;
}

export default function CompareProperties() {
  const [params,setParams] = useSearchParams();
  const ids = [...new Set((params.get('ids') || '').split(',').filter(id => /^[a-f\d]{24}$/i.test(id)))].slice(0,4);
  const change = values => setParams(values.length ? {ids:values.join(',')} : {});
  return <CustomerPage title="Compare properties" actions={ids.length > 0 && <button onClick={() => change([])}>Clear all</button>}>
    <p>Choose up to four listings. Share this page’s URL to share your comparison.</p>
    {ids.length < 4 && <PropertyPicker exclude={ids} onSelect={id => change([...ids,id])} />}
    {!!ids.length && <Table ids={ids} change={change} />}
  </CustomerPage>;
}
