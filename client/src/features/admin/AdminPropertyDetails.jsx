import PropertyMap from '../../shared/components/PropertyMap';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import AdminPage, { RequestState } from './AdminPage';
import { useAdminData } from './adminData';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';

export default function AdminPropertyDetails() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const valid = /^[a-f\d]{24}$/i.test(id);
  const request = useAdminData(valid ? 'properties/' + id : null);
  if (!valid) return <Navigate to="/all-properties" replace />;
  return <AdminPage title="Property details" actions={<Link className="action" to="/all-properties">All properties</Link>}>
    <RequestState request={request}>{row => <section>
      <div className="tools"><h2>{row.title}</h2>
        <Link className="action primary" to={'/edit-property/' + id}>Edit property</Link>
        {row.status !== 'Draft' && <Link to={'/property/' + id}>View listing</Link>}
      </div>
      <div className="fields">{row.images.map((image,i) => <img key={image + i} src={propertyImage({ images: [image] })} alt={row.title} />)}</div>
      <dl><dt>Listing</dt><dd>{formatPrice(row)} · {row.status} · {row.listingType} · {row.propertyType} {row.category}</dd>
        <dt>Address</dt><dd>{Object.values(row.address || {}).join(', ')}</dd>
        <dt>Details</dt><dd>{row.description}</dd>
        <dt>Features</dt><dd>{row.bedrooms} bedrooms · {row.bathrooms} bathrooms · {row.features.join(', ')}</dd>
        <dt>Landlord</dt><dd>{row.landlord?.name || 'Unassigned'}</dd>
        <dt>Listing views</dt><dd>{row.viewsCount}</dd>
      </dl>
      <PropertyMap {...row} />
    </section>}</RequestState>
  </AdminPage>;
}
