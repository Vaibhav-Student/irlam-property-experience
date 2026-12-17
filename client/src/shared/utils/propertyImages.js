import heroIrlamHome from '../assets/hero_irlam_home.jpg';
import semiLiverpoolRoad from '../assets/prop_semi_liverpool_rd.jpg';
import apartmentIrlamLocks from '../assets/prop_apt_irlam_locks.jpg';
import detachedCadishead from '../assets/prop_detached_cadishead.jpg';
import commercialHighStreet from '../assets/prop_commercial_high_st.jpg';
import areaIrlamCanal from '../assets/area_irlam_canal.jpg';
import areaCadisheadPark from '../assets/area_cadishead_park.jpg';

const API_ORIGIN =
  (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

// Database `images` may hold local filenames (seed data), `/uploads/...`
// paths (multer uploads) or full URLs.
const FILE_MAP = {
  'hero_irlam_home.jpg': heroIrlamHome,
  'prop_semi_liverpool_rd.jpg': semiLiverpoolRoad,
  'prop_apt_irlam_locks.jpg': apartmentIrlamLocks,
  'prop_detached_cadishead.jpg': detachedCadishead,
  'prop_commercial_high_st.jpg': commercialHighStreet,
  'area_irlam_canal.jpg': areaIrlamCanal,
  'area_cadishead_park.jpg': areaCadisheadPark,
};

export function propertyImage(property) {
  const first = property?.images?.[0];
  if (first) {
    if (FILE_MAP[first]) return FILE_MAP[first];
    if (first.startsWith('/uploads/')) return `${API_ORIGIN}${first}`;
    if (first.startsWith('http')) return first;
  }
  return heroIrlamHome;
}

/** Indian price formatting: ₹3.25 Cr / ₹85 Lakh / ₹1,15,000 */
export function formatINR(amount) {
  const n = Number(amount) || 0;
  if (n >= 1e7) {
    const cr = n / 1e7;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }
  if (n >= 1e5) {
    const lakh = n / 1e5;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, '')} Lakh`;
  }
  return `₹${n.toLocaleString('en-IN')}`;
}

export function formatPrice(property) {
  if (!property || property.price === undefined) return '';
  const formatted = formatINR(property.price);
  if (property.priceFrequency === 'pcm') return `${formatted}/month`;
  if (property.priceFrequency === 'pw') return `${formatted}/week`;
  return formatted;
}
