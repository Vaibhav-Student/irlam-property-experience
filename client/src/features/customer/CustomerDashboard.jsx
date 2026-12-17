import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import Icon from '../../shared/components/AdminIcon';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import { formatPrice, propertyImage } from '../../shared/utils/propertyImages';
import './CustomerDashboard.css';

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

/**
 * Customer Dashboard — live account overview from GET /api/users/dashboard:
 * saved properties, upcoming viewings (with cancel), active enquiries and
 * recent valuations. Protected route (see components/ProtectedRoute.jsx).
 * Page styles: s../../shared/styles/CustomerDashboard.css
 */
function CustomerDashboard() {
  const { user } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const load = useCallback(async (signal) => {
    try {
      const { data: res } = await api.get('/users/dashboard', { signal });
      if (signal?.aborted) return;
      setData(res.data);
      setError('');
    } catch (err) {
      if (signal?.aborted) return;
      setError(apiErrorMessage(err, 'Could not load your dashboard. Please try again.'));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const request = new AbortController();
    void Promise.resolve().then(() => load(request.signal));
    return () => request.abort();
  }, [load]);

  const handleCancelViewing = async (id) => {
    if (!window.confirm('Cancel this viewing?')) return;
    setCancellingId(id);
    try {
      await api.put(`/viewings/${id}/cancel`);
      await load();
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not cancel this viewing. Please try again.'));
    } finally {
      setCancellingId(null);
    }
  };

  const firstName = (data?.user?.name || user?.name || 'there').split(' ')[0];

  return (
    <CustomerPage showFooter dashboard title={'Welcome back, '+firstName}
      description="Your saved homes, appointments and conversations."
      actions={<Link className="cp-btn cp-primary" to="/listings"><Icon name="search"/>Find a property</Link>}>
        {error && (
          <div className="dashboard-error" role="alert">
            {error} <button onClick={()=>load()}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="co-loading" role="status">Loading your dashboard…</div>
        ) : (
          <>
            <section className="dashboard-stats" aria-label="Dashboard summary">
              {[
                ['Saved properties','favorite','/my-saved-properties',data?.savedCount],
                ['Upcoming viewings','calendar_today','/viewing-request-tracking',data?.upcomingViewingsCount],
                ['Active enquiries','mail','/enquiry-history',data?.activeEnquiriesCount],
                ['Valuations','request_quote','/my-valuations',data?.valuationsCount],
              ].map(([label,icon,path,count])=><Link key={path} className="dashboard-stat" to={path}>
                <span><Icon name={icon} size={21}/></span>
                <div>{label}<strong>{count ?? 0}</strong></div>
                <Icon name="arrow" size={16}/>
              </Link>)}
            </section>

            <section className="co-block" aria-label="Saved properties">
              <h2 className="dashboard-section__title">
                Saved Properties
                <Link to="/my-saved-properties" className="dashboard-section__link">
                  View all saved
                </Link>
              </h2>
              {data?.savedProperties?.length ? (
                <div className="co-homes">
                  {data.savedProperties.map((p) => (
                    <article key={p._id} className="co-home">
                      <img loading="lazy" src={propertyImage(p)} alt={p.title} className="dashboard-card__img" />
                      <div className="co-home-body">
                        <span className="dashboard-card__price">{formatPrice(p)}</span>
                        <h3 className="dashboard-card__title">{p.title}</h3>
                        <p className="dashboard-card__meta">
                          {p.address?.street}, {p.address?.area} {p.address?.postcode}
                        </p>
                        <Link to={`/property/${p.slug || p._id}`} className="dashboard-card__link">
                          View Details
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">
                  You have not saved any properties yet. Browse{' '}
                  <Link to="/residential-properties-for-sale">properties for sale in Bodakdev &amp; Satellite</Link>{' '}
                  and tap save on the ones you love.
                </div>
              )}
            </section>

            <section className="co-block" aria-label="Upcoming viewings">
              <h2 className="dashboard-section__title"><Link to="/viewing-request-tracking">Upcoming Viewings</Link></h2>
              {data?.upcomingViewings?.length ? (
                <div className="dashboard-list">
                  {data.upcomingViewings.map((v) => (
                    <div key={v._id} className="dashboard-row">
                      <div className="dashboard-row__main">
                        <Link to={'/viewing-request-details?id='+v._id} className="dashboard-row__title">
                          {v.property?.title || 'Property viewing'}
                        </Link>
                        <span className="dashboard-row__meta">
                          {formatDate(v.preferredDate)} · {v.preferredTimeSlot} · {v.viewingType}
                        </span>
                      </div>
                      <span
                        className={`dashboard-badge ${v.status === 'Confirmed' ? 'dashboard-badge--green' : 'dashboard-badge--gold'}`}
                      >
                        {v.status}
                      </span>
                      {(v.status === 'Pending' || v.status === 'Confirmed') && (
                        <button
                          type="button"
                          className="dashboard-cancel"
                          disabled={cancellingId === v._id}
                          onClick={() => handleCancelViewing(v._id)}
                        >
                          {cancellingId === v._id ? 'Cancelling…' : 'Cancel Viewing'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">
                  No upcoming viewings. <Link to="/book-a-viewing">Book a viewing</Link>
                </div>
              )}
            </section>

            <section className="co-block" aria-label="Active enquiries">
              <h2 className="dashboard-section__title"><Link to="/enquiry-history">Active Enquiries</Link></h2>
              {data?.activeEnquiries?.length ? (
                <div className="dashboard-list">
                  {data.activeEnquiries.map((e) => (
                    <div key={e._id} className="dashboard-row">
                      <div className="dashboard-row__main">
                        <span className="dashboard-row__title">
                          {e.subject || e.enquiryType} — {e.property?.title || 'General enquiry'}
                        </span>
                        <span className="dashboard-row__meta">
                          Sent {formatDate(e.createdAt)}
                          {e.adminReply ? ` · Reply: ${e.adminReply}` : ''}
                        </span>
                      </div>
                      <span className="dashboard-badge">{e.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">No active enquiries right now.</div>
              )}
            </section>

            {!!data?.recentValuations?.length && (
              <section className="co-block" aria-label="Recent valuations">
                <h2 className="dashboard-section__title"><Link to="/my-valuations">Recent Valuation Requests</Link></h2>
                <div className="dashboard-list">
                  {data.recentValuations.map((v) => (
                    <div key={v._id} className="dashboard-row">
                      <div className="dashboard-row__main">
                        <span className="dashboard-row__title">{v.address}</span>
                        <span className="dashboard-row__meta">
                          {v.valuationType} valuation
                          {v.estimatedValueMin
                            ? ` · Estimate ${formatPrice({ price: v.estimatedValueMin })} – ${formatPrice({ price: v.estimatedValueMax })}`
                            : ''}
                        </span>
                      </div>
                      <span className="dashboard-badge">{v.status}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
    </CustomerPage>
  );
}

export default CustomerDashboard;







