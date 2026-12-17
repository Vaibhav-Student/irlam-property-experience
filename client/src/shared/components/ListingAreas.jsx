import { Link } from 'react-router-dom';
import useResource from '../services/useResource';
import { LoadState } from './CustomerPage';

export default function ListingAreas() {
  const request = useResource('/properties/areas');
  return <section className="cp-panel">
    <h2>Areas with current listings</h2>
    <LoadState request={request}>{names => names.length ?
      <div className="flex flex-wrap gap-3">
        {names.map(name => <Link className="cp-btn" key={name}
          to={'/advanced-property-search?area=' + encodeURIComponent(name) + '&exactArea=1'}>{name}</Link>)}
      </div> : <p>No properties are currently listed.</p>}
    </LoadState>
  </section>;
}
