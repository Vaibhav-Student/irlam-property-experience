import { Link, useLocation } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import { useAuth } from '../../shared/context/useAuth';

export default function ViewingRequestConfirmed() {
  const { state } = useLocation();
  const { user } = useAuth();
  const receipt = state?.receipt;
  return <CustomerPage title={receipt ? 'Viewing request received' : 'Viewing requests'}>
    <section className="cp-panel">
      {receipt && <>
        <h2>{receipt.title}</h2>
        <p>{receipt.date} · {receipt.time} IST</p>
        <p>Reference {receipt.id}</p>
        <p>The agency still needs to confirm your appointment.</p>
      </>}
      <div className="cp-actions">
        <Link to="/book-a-viewing">Book a viewing</Link>
        {user && <Link to={'/viewing-request-tracking'+(receipt ? '?id='+receipt.id : '')}>Track requests</Link>}
      </div>
    </section>
  </CustomerPage>;
}
