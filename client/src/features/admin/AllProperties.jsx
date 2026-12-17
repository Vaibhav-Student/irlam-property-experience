import AdminIcon from '../../shared/components/AdminIcon';
import { readAdmin } from './adminData';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AdminSidebar, { AdminTop } from '../../shared/components/AdminSidebar';
import api, { apiErrorMessage } from '../../shared/services/api';
import { formatPrice, propertyImage } from '../../shared/utils/propertyImages';
import '../../shared/styles/AdminLayout.css';
import './AdminPage.css';
import './AllProperties.css';

/**
 * All Properties (admin) — live list from GET /api/admin/properties with
 * search/status/type filters and working delete (DELETE /api/admin/properties/:id).
 * New listings created in Add New Property appear here immediately.
 * Page styles: s../../shared/styles/AllProperties.css (+ AdminLayout.css)
 */

const LISTING_LABELS = {
  'residential-sale': 'Residential Sale',
  'residential-rent': 'Residential Rent',
  'commercial-sale': 'Commercial Sale',
  'commercial-rent': 'Commercial Rent',
};

function badgeClass(status) {
  switch (status) {
    case 'Available':
      return 'allprop-badge--available';
    case 'Draft':
      return 'allprop-badge--draft';
    case 'Under Offer':
    case 'Let Agreed':
      return 'allprop-badge--offer';
    case 'Sold':
      return 'allprop-badge--sold';
    case 'Rented':
      return 'allprop-badge--rented';
    default:
      return 'allprop-badge--draft';
  }
}

export default function AllProperties() {
  const [searchParams] = useSearchParams();
  const justCreated = searchParams.get('created') === '1';

  const [properties, setProperties] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(
    justCreated ? 'Property created successfully.' : '',
  );
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = { data: await readAdmin('properties') };
      setProperties(data.data || []);
      setTotal(data.pagination?.total ?? (data.data || []).length);
      setError('');
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not load properties. Please try again.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('Newest');
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (typeFilter !== 'All' && p.listingType !== typeFilter) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.address?.street,
        p.address?.area,
        p.address?.city,
        p.address?.postcode,
        p.propertyType,
        p.slug,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [properties, search, statusFilter, typeFilter]);

  const sorted = [...visible];
  if (sort === 'Price low to high') sorted.sort((a,b) => a.price - b.price);
  if (sort === 'Price high to low') sorted.sort((a,b) => b.price - a.price);
  const pages = Math.max(1, Math.ceil(sorted.length / 12));
  const current = Math.min(page, pages);

  const stats = useMemo(
    () => ({
      total: total || properties.length,
      available: properties.filter((p) => p.status === 'Available').length,
      featured: properties.filter((p) => p.featured).length,
      draft: properties.filter((p) => p.status === 'Draft').length,
    }),
    [properties, total],
  );

  const handleDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/properties/${toDelete._id}`);
      setProperties((prev) => prev.filter((p) => p._id !== toDelete._id));
      setTotal((t) => Math.max(0, t - 1));
      setSuccess(`“${toDelete.title}” deleted.`);
      setError('');
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not delete this property.'));
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <div className="admin-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <AdminSidebar />

      <div className="admin-main flex-1 flex flex-col min-w-0">
        <AdminTop title="All properties" />
        <header className="allprop-head">
          <div>
            <h1 className="allprop-title">All Properties</h1>
            <p className="allprop-subtitle">
              Search listings, manage drafts and update availability.
            </p>
          </div>
          <Link to="/add-new-property" className="allprop-add-btn">
            <AdminIcon name="add" size={19} />
            Add Property
          </Link>
        </header>

        <div className="allprop-body">
          {success && (
            <div className="allprop-alert allprop-alert--success" role="status">
              {success}
            </div>
          )}
          {error && (
            <div className="allprop-alert allprop-alert--error" role="alert">
              {error} <button type="button" onClick={load}>Retry</button>
            </div>
          )}

          <section className="allprop-stats" aria-label="Listing summary">
            <div className="allprop-stat">
              <span className="allprop-stat__value">{stats.total}</span>
              <span className="allprop-stat__label">Total Listings</span>
            </div>
            <div className="allprop-stat">
              <span className="allprop-stat__value">{stats.available}</span>
              <span className="allprop-stat__label">Available</span>
            </div>
            <div className="allprop-stat">
              <span className="allprop-stat__value">{stats.featured}</span>
              <span className="allprop-stat__label">Featured</span>
            </div>
            <div className="allprop-stat">
              <span className="allprop-stat__value">{stats.draft}</span>
              <span className="allprop-stat__label">Drafts</span>
            </div>
          </section>

          <div className="allprop-toolbar">
            <select aria-label="Sort properties" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
              <option>Newest</option><option>Price low to high</option><option>Price high to low</option>
            </select>
            <label className="allprop-search">
              <AdminIcon name="search" size={19} />
              <input
                type="search"
                placeholder="Search by title, street, area or postcode…"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                aria-label="Search properties"
              />
            </label>
            <select
              className="allprop-filter"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              {['Available', 'Under Offer', 'Let Agreed', 'Sold', 'Rented', 'Draft'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              className="allprop-filter"
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
              aria-label="Filter by listing type"
            >
              <option value="All">All Listing Types</option>
              {Object.entries(LISTING_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <span className="allprop-count">
              Showing {visible.length} of {stats.total} {stats.total === 1 ? 'property' : 'properties'}
            </span>
          </div>

          {loading ? (
            <div className="allprop-state">Loading properties…</div>
          ) : visible.length === 0 ? (
            <div className="allprop-state">
              No properties match your filters. Try clearing the search or{' '}
              <Link to="/add-new-property">add a new property</Link>.
            </div>
          ) : (
            <div className="allprop-table-wrap">
              <table className="allprop-table" aria-label="Properties">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Views</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.slice((current-1)*12, current*12).map((p) => (
                    <tr key={p._id}>
                      <td>
                        <div className="allprop-prop">
                          <img src={propertyImage(p)} alt={p.title} />
                          <span>
                            <span className="allprop-prop__title">{p.title}</span>
                            <span className="allprop-prop__addr">
                              {p.address?.street}, {p.address?.area} {p.address?.city} {p.address?.postcode}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td data-label="Type">
                        {p.propertyType}
                        <span className="allprop-prop__addr">
                          {LISTING_LABELS[p.listingType] || p.listingType}
                        </span>
                      </td>
                      <td data-label="Price" className="allprop-price">{formatPrice(p)}</td>
                      <td data-label="Status">
                        <span className={`allprop-badge ${badgeClass(p.status)}`}>{p.status}</span>
                        {p.featured && <span className="allprop-badge allprop-badge--offer" style={{ marginLeft: 6 }}>Featured</span>}
                      </td>
                      <td data-label="Views">{p.viewsCount ?? 0}</td>
                      <td>
                        <span className="allprop-actions">
                          <Link
                            to={`/admin-property-details?id=${p._id}`}
                            className="allprop-icon-btn"
                            aria-label={`View ${p.title}`}
                            title="View details"
                          >
                            <AdminIcon name="visibility" size={19} />
                          </Link>
                          <Link
                            to={`/edit-property/${p._id}`}
                            className="allprop-icon-btn"
                            aria-label={`Edit ${p.title}`}
                            title="Edit property"
                          >
                            <AdminIcon name="edit" size={19} />
                          </Link>
                          <button
                            type="button"
                            className="allprop-icon-btn allprop-icon-btn--danger"
                            aria-label={`Delete ${p.title}`}
                            title="Delete property"
                            onClick={() => setToDelete(p)}
                          >
                            <AdminIcon name="delete" size={19} />
                          </button>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
                <div className="property-pages">
                  <button disabled={current <= 1} onClick={() => setPage(current-1)}>Previous</button>
                  <span>Page {current} of {pages}</span>
                  <button disabled={current >= pages} onClick={() => setPage(current+1)}>Next</button>
                </div>
            </div>
          )}
        </div>
      </div>

      {toDelete && (
        <dialog ref={node => { if (node && !node.open) node.showModal(); }} onCancel={() => setToDelete(null)} className="allprop-modal-overlay" aria-label="Confirm delete">
          <div className="allprop-modal">
            <AdminIcon name="warning" size={32} />
            <h3 className="allprop-modal__title">Delete Property Listing?</h3>
            <p className="allprop-modal__text">
              Are you sure you want to remove <strong>{toDelete.title}</strong>
              {toDelete.address?.street ? `, ${toDelete.address.street}, ${toDelete.address.area}` : ''}?
              This action archives the listing and removes it from saved favourites.
            </p>
            <div className="allprop-modal__actions">
              <button
                type="button"
                className="allprop-modal__cancel"
                onClick={() => setToDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="allprop-modal__confirm"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}








