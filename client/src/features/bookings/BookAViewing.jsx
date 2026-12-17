import { Link, useNavigate } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import ListingSelection from '../properties/PropertyPicker';
import PropertyRequest from './PropertyRequest';

export default function BookAViewing() {
  const navigate = useNavigate();
  return <CustomerPage title="Book a viewing">
    <ListingSelection available>{row => <section className="cp-panel">
      <h2><Link to={'/property/'+row._id}>{row.title}</Link></h2>
      {['Available','Under Offer'].includes(row.status) ?
        <PropertyRequest property={row._id} type="viewings" close={()=>navigate('/property/'+row._id)} /> :
        <p>This property is unavailable for viewings.</p>}
    </section>}</ListingSelection>
  </CustomerPage>;
}
