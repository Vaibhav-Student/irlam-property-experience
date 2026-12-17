import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { apiErrorMessage } from '../../shared/services/api';
import { useAuth } from '../../shared/context/useAuth';
import '../../shared/styles/CustomerPage.css';

export default function PropertyActions({ property, compact = false }) {
  const id = property._id;
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const saved = user?.savedProperties?.includes(id);
  async function toggle() {
    if (!user) return navigate('/login',{state:{from:location.pathname+location.search}});
    setBusy(true);
    setError('');
    try {
      const {data} = await api[saved ? 'delete' : 'put']('/users/saved/' + id);
      setUser(current => {
        if (!current) return current;
        const ids = (current.savedProperties || []).filter(value => value !== id);
        return {...current,savedProperties:data.saved ? [...ids,id] : ids};
      });
    } catch(err) { setError(apiErrorMessage(err,'Could not update saved listings.')); }
    finally { setBusy(false); }
  }
  return <div>
    <div className="flex gap-3 flex-wrap items-center my-3">
      {user?.role !== 'admin' && <button className="cp-btn" disabled={busy} aria-pressed={!!saved} onClick={toggle}>
        {busy ? 'Saving…' : saved ? 'Remove from saved' : 'Save property'}
      </button>}
      <Link className="cp-btn" to={'/compare-properties?ids='+id}>Compare</Link>
      {!compact && <>
        <Link className="cp-btn" to={'/property-image-gallery?id='+id}>Gallery</Link>
        <Link className="cp-btn" to={'/property-map-view?id='+id}>Map</Link>
        {property.floorPlan?.startsWith('/uploads/') && <a className="cp-btn" href={api.defaults.baseURL.replace(/\/api\/?$/,'') + property.floorPlan} target="_blank" rel="noreferrer">Floor plan</a>}
        {/^https?:\/\//i.test(property.virtualTourUrl) && <a className="cp-btn" href={property.virtualTourUrl} target="_blank" rel="noreferrer">Virtual tour</a>}
      </>}
    </div>
    {error && <p role="alert">{error}</p>}
  </div>;
}
