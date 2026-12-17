import { useState } from 'react';
import { cleanSearch, searchPurpose, typesFor } from '../../shared/utils/propertySearch';
import PropertyActions from './PropertyActions';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import useResource from '../../shared/services/useResource';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';

const sortAliases = new Map([
  ['price','price-asc'], ['-price','price-desc'], ['-createdAt','newest'], ['bedrooms','beds-desc'],
]);

export default function LiveListings({ listingType }) {
  const route = useLocation();
  const [params,setParams] = useSearchParams();
  const filters = cleanSearch(params,listingType);
  const { data, pagination, error, reload } = useResource('/properties?' + filters);
  function changePage(page) {
    const updated = new URLSearchParams(params);
    updated.set('page',page);
    setParams(updated);
  }
  return <CustomerPage showFooter title={listingType ? listingType.replace('-',' properties for ').replace(/^./,c=>c.toUpperCase()) : 'Property search'}>
    <SearchForm key={route.key} expanded={route.pathname === '/advanced-property-search'} params={filters} listingType={listingType} setParams={setParams} />
    {error ? <p role="alert">{error} <button onClick={reload}>Retry</button></p> : !data ? <p>Loading…</p> :
      !data.length ? <p>No matching listings.</p> : <>
        <div className="co-homes">{data.map(row => <article key={row._id} className="co-home"><Link to={'/property/' + row._id}>
          <img loading="lazy" src={propertyImage(row)} className="w-full h-52 object-cover" alt={row.title} />
          <div className="p-5"><b>{formatPrice(row)}</b><h2 className="text-xl font-bold mb-2">{row.title}</h2>
            <p>{[row.address?.area,row.address?.city,row.propertyType,row.status].filter(Boolean).join(' · ')}</p><p>{row.category}</p>
          </div>
        </Link><div className="px-5"><PropertyActions compact property={row} /></div></article>)}</div>
        <div className="cp-actions"><button disabled={pagination.page <= 1} onClick={() => changePage(pagination.page-1)}>Previous</button>
          <p>{pagination.page} / {pagination.pages} · {pagination.total} results</p>
          <button disabled={pagination.page >= pagination.pages} onClick={() => changePage(pagination.page+1)}>Next</button></div>
      </>}
  </CustomerPage>;
}

function SearchForm({ expanded, params, listingType, setParams }) {
  const [purpose,setPurpose] = useState(() => searchPurpose(params,listingType));
  const [warning,setWarning] = useState('');
  const [nearby,setNearby] = useState(params.has('lat') || params.has('lng'));
  const [locating,setLocating] = useState(false);
  const [point,setPoint] = useState({lat:params.get('lat') || '', lng:params.get('lng') || ''});
  const advanced = ['minPrice','maxPrice','beds','baths','tenure','epc','area','postcode',
    'minSqFt','maxSqFt','featured','lat'].filter(key=>params.get(key));

  function locate() {
    if (!navigator.geolocation) return setWarning('Location unavailable. Enter coordinates manually.');
    setLocating(true);
    setWarning('');
    navigator.geolocation.getCurrentPosition(({coords}) => {
      setPoint({lat:coords.latitude.toFixed(4),lng:coords.longitude.toFixed(4)});
      setLocating(false);
    }, () => {
      setWarning('Could not access your location. Enter coordinates manually or turn off nearby search.');
      setLocating(false);
    }, {timeout:10000});
  }
  return <form className="customer-form cp-panel co-search" onSubmit={e => {
      e.preventDefault();
      const next = new URLSearchParams(new FormData(e.currentTarget));
      if (params.get('exactArea') === '1' && next.get('area') === params.get('area')) next.set('exactArea','1');
      if (next.get('minPrice') && next.get('maxPrice') && Number(next.get('minPrice')) > Number(next.get('maxPrice'))) {
        setWarning('Minimum price cannot exceed maximum price.');
        return;
      }
      if (next.get('minSqFt') && next.get('maxSqFt') && Number(next.get('minSqFt')) > Number(next.get('maxSqFt'))) {
        setWarning('Minimum floor area cannot exceed maximum floor area.');
        return;
      }
      setWarning('');
      setParams(cleanSearch(next,listingType));
    }}>
      <div className="cp-grid">
        <input aria-label="Location or keyword" name="keyword" placeholder="Location or keyword" defaultValue={params.get('keyword') || ''} />
        {!listingType && <select name="mode" aria-label="Purpose" value={purpose} onChange={e => {
          const mode = e.target.value;
          setPurpose(mode);
          setWarning('');
          const fields = e.target.form.elements;
          fields.minPrice.value = '';
          fields.maxPrice.value = '';
          if (mode.toLowerCase().startsWith('commercial')) fields.beds.value = '';
          if (!typesFor(mode).some(type => type.toLowerCase() === fields.propertyType.value)) fields.propertyType.value = 'all';
        }}>
          <option value="">All listings</option><option>Buy</option><option>Rent</option><option>Commercial</option>
          <option value="commercial-sale">Commercial for sale</option><option value="commercial-rent">Commercial to rent</option>
        </select>}
        <select name="propertyType" aria-label="Property type" defaultValue={params.get('propertyType')?.toLowerCase() || 'all'}>
          <option value="all">All types</option>
          {typesFor(purpose).map(t =>
            <option key={t} value={t.toLowerCase()}>{t}</option>)}
        </select>
      </div>
      <details open={expanded || advanced.length>0}>
        <summary>Advanced filters{advanced.length ? ' ('+advanced.length+')' : ''}</summary>
        <div className="cp-grid">
          {[
            ['minPrice','Minimum price'],['maxPrice','Maximum price'],
            ['beds','Minimum bedrooms'],['baths','Minimum bathrooms'],
            ['minSqFt','Minimum floor area (sq ft)'],['maxSqFt','Maximum floor area (sq ft)'],
          ].map(([name,label]) => <label key={name}>{label}
            <input type="number" min="0" name={name} placeholder="Any" defaultValue={params.get(name) || ''}
              disabled={name==='beds' && purpose.toLowerCase().startsWith('commercial')} />
          </label>)}
          <label>Area<input name="area" placeholder="Neighbourhood or city" defaultValue={params.get('area') || ''} /></label>
          <label>Postcode<input name="postcode" placeholder="Full or partial postcode" defaultValue={params.get('postcode') || ''} /></label>
          <label>Tenure<select name="tenure" defaultValue={params.get('tenure') || ''}>
            <option value="">Any tenure</option><option>Freehold</option><option>Leasehold</option><option>Share of Freehold</option><option>N/A</option>
          </select></label>
          <label>EPC rating<select name="epc" defaultValue={params.get('epc') || ''}>
            <option value="">Any EPC rating</option>{['A','B','C','D','E','F','G','Exempt'].map(v=><option key={v}>{v}</option>)}
          </select></label>
          <label className="cp-check"><input name="featured" type="checkbox" value="true" defaultChecked={params.get('featured')==='true'} />Featured only</label>
          <label className="cp-check"><input type="checkbox" checked={nearby} disabled={locating}
            onChange={e=>{setNearby(e.target.checked);setWarning('');}} />Search within a radius</label>
        </div>
        {nearby && <fieldset>
          <legend>Nearby properties</legend>
          <p className="co-note">Only listings with map pins are included. Coordinates appear in the search URL.</p>
          <button type="button" className="cp-btn my-3" onClick={locate} disabled={locating}>
            {locating ? 'Finding location...' : 'Use my location'}
          </button>
          <div className="cp-grid">
            {['lat','lng'].map((name,i) => <label key={name}>{i ? 'Longitude' : 'Latitude'}
              <input type="number" name={name} required step="any" min={i ? -180 : -90} max={i ? 180 : 90}
                value={point[name]} disabled={locating} onChange={e=>setPoint({...point,[name]:e.target.value})} />
            </label>)}
            <label>Radius (km)<input type="number" name="radiusKm" min="0.1" max="20000" step="any" required defaultValue={params.get('radiusKm') || '5'} /></label>
          </div>
        </fieldset>}
      </details>
      {warning && <p role="alert">{warning}</p>}
      <div className="co-search-actions">
      {nearby ? <span>Nearest first</span> : (
        <select aria-label="Sort" name="sort"
          defaultValue={sortAliases.get(params.get('sort')) || params.get('sort') || 'featured'}
          onChange={event => event.currentTarget.form.requestSubmit()}>
          <option value="featured">Featured first</option>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
          <option value="beds-desc">Most bedrooms</option>
          <option value="views">Most viewed</option>
        </select>
      )}
      <button type="reset" onClick={() => {setPurpose(searchPurpose(new URLSearchParams(),listingType)); setWarning(''); setNearby(false); setParams({});}}>Reset filters</button>
      <button disabled={locating} className="cp-primary">Search</button>
      </div>
    </form>;
}
