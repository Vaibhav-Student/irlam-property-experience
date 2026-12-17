import ListingAreas from './ListingAreas';
import { Link } from 'react-router-dom';
import { LoadState } from './CustomerPage';
import useResource from '../services/useResource';
import { formatPrice, propertyImage } from '../utils/propertyImages';

export default function AreaListings({ area }) {
  const search = '?area=' + encodeURIComponent(area.trim()) + '&exactArea=1';
  const listings = useResource('/properties' + search + '&limit=3');
  return <section id="area-listings" className="cp-panel">
      <div className="cp-actions">
        <h2>Properties in {area}</h2>
        <Link className="cp-btn" to={'/advanced-property-search' + search}>Search {area}</Link>
      </div>
      <LoadState request={listings}>{rows => rows.length ?
        <div className="co-homes">{rows.map(row =>
          <Link className="co-home" key={row._id} to={'/property/' + row._id}>
            <img className="w-full h-44 object-cover rounded mb-3" loading="lazy" src={propertyImage(row)} alt="" />
            <h3>{row.title}</h3>
            <p className="co-note">{[row.address?.area,row.address?.city].filter(Boolean).join(', ')}</p>
            <p>{formatPrice(row).replace(/^\?/, '\u20B9')}</p>
          </Link>)}</div>
        : <><p className="mb-4">No properties are currently listed in {area}. <Link className="underline" to="/contact-us">Ask the agency about upcoming listings</Link></p><ListingAreas /></>}
      </LoadState>
    </section>;
}
