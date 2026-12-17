import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import Icon from '../../shared/components/AdminIcon';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import { formatPrice, propertyImage } from '../../shared/utils/propertyImages';
import './MySavedProperties.css';

/**
 * My Saved Properties — live list from GET /api/users/saved with unsave via
 * DELETE /api/users/saved/:propertyId. Protected route.
 * Page styles: s../../shared/styles/MySavedProperties.css
 */
function MySavedProperties() {
  const { setUser } = useAuth();
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removingId, setRemovingId] = useState(null);

  const load = useCallback(async (signal) => {
    try {
      const { data } = await api.get('/users/saved', { signal });
      if (signal?.aborted) return;
      setSaved(data.data || []);
      setError('');
    } catch (err) {
      if (signal?.aborted) return;
      setError(apiErrorMessage(err, 'Could not load your saved properties.'));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const request = new AbortController();
    void Promise.resolve().then(() => load(request.signal));
    return () => request.abort();
  }, [load]);

  const handleRemove = async (propertyId) => {
    setRemovingId(propertyId);
    try {
      await api.delete(`/users/saved/${propertyId}`);
      setSaved((prev) => prev.filter((p) => p._id !== propertyId));
      setUser(current => current && ({
        ...current, savedProperties:(current.savedProperties || []).filter(id => String(id) !== propertyId),
      }));
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not remove this property. Please try again.'));
    } finally {
      setRemovingId(null);
    }
  };

  const [search,setSearch] = useState('');
  const [sort,setSort] = useState('');
  const visible = saved.filter(p=>[p.title,p.propertyType,p.address?.street,p.address?.area,p.address?.postcode]
    .join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  if(sort) visible.sort((a,b)=>sort==='low' ? a.price-b.price : b.price-a.price);
  return (
    <CustomerPage showFooter title="Saved properties" description="Review your shortlist and compare homes."
      actions={<Link className="cp-btn cp-primary" to="/listings"><Icon name="search"/>Browse properties</Link>}>
        {saved.length > 0 && <div className="customer-form cp-grid co-filters">
          <input type="search" aria-label="Search saved properties" placeholder="Search by address or property" value={search} onChange={e=>setSearch(e.target.value)}/>
          <select aria-label="Sort saved properties" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="">Saved order</option><option value="low">Lowest price first</option><option value="high">Highest price first</option>
          </select>
          <span aria-live="polite">{visible.length} of {saved.length} saved</span>
        </div>}
        {error && (
          <div className="saved-error" role="alert">
            {error} <button onClick={()=>load()}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="co-loading" role="status">Loading your saved properties…</div>
        ) : saved.length ? (
          <div className="co-homes">
            {!visible.length && <p>No matches. <button onClick={()=>setSearch('')}>Clear search</button></p>}
            {visible.map((p) => (
              <article key={p._id} className="saved-card co-home">
                <img loading="lazy" src={propertyImage(p)} alt={p.title} className="saved-card__img" />
                <div className="co-home-body">
                  <span className="saved-card__price">{formatPrice(p)}</span>
                  <h2 className="saved-card__title">{p.title}</h2>
                  <p className="saved-card__meta">
                    {p.address?.street}, {p.address?.area} {p.address?.postcode}
                  </p>
                  <p className="saved-card__meta">
                    {p.bedrooms} Beds · {p.bathrooms} Baths
                    {p.propertyType ? ` · ${p.propertyType}` : ''}
                  </p>
                  <div className="saved-card__actions">
                    <Link to={'/compare-properties?ids='+p._id}>Compare</Link>
                    <Link to={`/property/${p.slug || p._id}`} className="saved-card__link">
                      View Details
                    </Link>
                    <button
                      type="button"
                      className="saved-remove"
                      disabled={removingId === p._id}
                      onClick={() => handleRemove(p._id)}
                    >
                      <Icon name="close" size={16}/>
                      {removingId === p._id ? 'Removing…' : 'Remove'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="saved-empty">
            <Icon name="favorite" size={32}/>
            <p>No saved properties yet. Browse homes for sale or to let in Bodakdev &amp; Satellite and save your favourites.</p>
            <Link to="/residential-properties-for-sale">Browse properties for sale</Link>
          </div>
        )}
    </CustomerPage>
  );
}

export default MySavedProperties;







