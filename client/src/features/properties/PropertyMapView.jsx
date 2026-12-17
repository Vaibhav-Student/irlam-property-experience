import PropertyMap from '../../shared/components/PropertyMap';
import { addressText } from '../../shared/utils/propertyLocation';
import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import ListingSelection from './PropertyPicker';

export default function PropertyMapView() {
  return <CustomerPage title="Property map"><ListingSelection>{row => {
    return <section className="cp-panel">
      <h2><Link to={'/property/'+row._id}>{row.title}</Link></h2>
      <p>{addressText(row.address)}</p>
      <PropertyMap {...row} />
    </section>;
  }}</ListingSelection></CustomerPage>;
}
