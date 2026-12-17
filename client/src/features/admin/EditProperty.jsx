import PropertyLocation from './PropertyLocation';
import { parsePin, pinText } from '../../shared/utils/propertyLocation';
import { useUnsavedChanges } from './adminData';
import AdminIcon from '../../shared/components/AdminIcon';
import { propertyImage } from '../../shared/utils/propertyImages';
import PropertyAssignment from './PropertyAssignment';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminSidebar, { AdminTop } from '../../shared/components/AdminSidebar';
import api, { apiErrorMessage } from '../../shared/services/api';
import '../../shared/styles/AdminLayout.css';
import './AddNewProperty.css';

/**
 * EditProperty — fully functional admin property editor.
 * Fetches the property from GET /api/admin/properties/:id, populates the form,
 * submits updates via PUT /api/admin/properties/:id (multipart form data with
 * optional new images), and deletes via DELETE /api/admin/properties/:id.
 */
const CATEGORIES = {
  'Residential For Sale': { listingType: 'residential-sale' },
  'Residential To Let': { listingType: 'residential-rent' },
  'Commercial For Sale': { listingType: 'commercial-sale' },
  'Commercial To Let': { listingType: 'commercial-rent' },
  'Land & Development': { listingType: 'commercial-sale' },
};


const PROPERTY_TYPES = [
  'Detached', 'Semi-Detached', 'Terraced', 'Bungalow', 'Apartment',
  'Studio', 'Retail', 'Office', 'Industrial', 'Land',
];



const FEATURE_OPTIONS = [
  'Gas Central Heating',
  'Double Glazing',
  'EV Charging Point',
  'Open-Plan Kitchen Diner',
  'No Onward Chain',
  'Near Bodakdev Station',
];

const PARKING_OPTIONS = ['Driveway (2 Cars)', 'Garage & Driveway', 'Allocated Bay', 'On-Street Parking', 'No Parking'];
const GARDEN_OPTIONS = ['Private Rear Garden', 'Front & Rear Gardens', 'South-Facing Courtyard', 'Communal Grounds', 'None'];
const EPC_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Exempt'];
const TENURE_OPTIONS = ['Freehold', 'Leasehold', 'Share of Freehold', 'N/A'];
const STATUS_OPTIONS = ['Available', 'Under Offer', 'Let Agreed', 'Sold', 'Rented', 'Draft'];

export default function EditProperty() {
  const { markDirty, markSaved } = useUnsavedChanges();
  const { id } = useParams();
  const formRef = useRef(null);
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({
    title: '', description: '', category: 'Residential For Sale',
    propertyType: 'Semi-Detached', price: '', priceFrequency: 'total',
    mapQuery: '', street: '', area: 'Bodakdev', city: 'Ahmedabad', postcode: '',
    bedrooms: '', bathrooms: '', receptions: '', areaSqFt: '',
    parking: 'Driveway (2 Cars)', garden: 'Private Rear Garden',
    epcRating: 'C', tenure: 'Freehold', status: 'Available', featured: false,
  });
  const [features, setFeatures] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToRemove, setImagesToRemove] = useState([]);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const previews = useMemo(
    () => imageFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [imageFiles],
  );

  useEffect(() => {
    if (!id) {
      navigate('/all-properties', { replace: true });
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        const { data } = await api.get(`/admin/properties/${id}`);
        if (cancelled) return;
        const p = data.data;
        setProperty(p);
        const addr = p.address || {};
        setForm({
          title: p.title || '',
          description: p.description || '',
          category: p.listingType === 'residential-sale' ? 'Residential For Sale'
            : p.listingType === 'residential-rent' ? 'Residential To Let'
            : p.listingType === 'commercial-sale' ? 'Commercial For Sale'
            : 'Commercial To Let',
          propertyType: p.propertyType || 'Semi-Detached',
          price: p.price ?? '',
          priceFrequency: p.priceFrequency || 'total',
          mapQuery: pinText(p.location, addr),
          street: addr.street || '',
          area: addr.area || 'Bodakdev',
          city: addr.city || 'Ahmedabad',
          postcode: addr.postcode || '',
          bedrooms: p.bedrooms ?? '',
          bathrooms: p.bathrooms ?? '',
          receptions: p.receptions ?? '',
          areaSqFt: p.areaSqFt ?? '',
          parking: p.parking || p.features?.find(f => PARKING_OPTIONS.includes(f)) || 'No Parking',
          garden: p.garden || p.features?.find(f => GARDEN_OPTIONS.includes(f)) || 'None',
          epcRating: p.epcRating || 'C',
          tenure: p.tenure || 'Freehold',
          status: p.status || 'Available',
          featured: !!p.featured,
        });
        setFeatures((p.features || []).filter(f => !PARKING_OPTIONS.includes(f) && !GARDEN_OPTIONS.includes(f)));
        setExistingImages(p.images || []);
        setImagesToRemove([]);
      } catch (err) {
        setBanner({ type: 'error', text: apiErrorMessage(err, 'Could not load property.') });
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id, navigate]);

  useEffect(() => () => previews.forEach(item => URL.revokeObjectURL(item.url)), [previews]);

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleFeature = (feature) =>
    setFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature],
    );

  const handleFiles = (e) => {
    const files = [...e.target.files];
    if (files.length) setImageFiles((prev) => [...prev, ...files].slice(0, 10));
    e.target.value = '';
  };

  const removeImage = (index) => setImageFiles((prev) => prev.filter((_, i) => i !== index));

  const removeExistingImage = (url) => {
    setImagesToRemove((prev) => [...prev, url]);
    setExistingImages((prev) => prev.filter((img) => img !== url));
  };

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Property title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || Number(form.price) <= 0) errs.price = 'Enter a price greater than ₹0';
    if (!form.city.trim()) errs.city = 'Enter the city';
    if (!form.area.trim()) errs.area = 'Enter the area';
    if (parsePin(form.mapQuery) === undefined) errs.mapQuery = 'Enter valid decimal or DMS coordinates, latitude first. Minutes and seconds must be below 60.';
    if (!form.street.trim()) errs.street = 'Street address is required';
    if (!form.postcode.trim()) errs.postcode = 'Postcode is required';
    if (!form.propertyType) errs.propertyType = 'Property type is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function submit(statusOverride) {
    setBanner(null);
    setSubmitting(true);
    try {
      const mapping = CATEGORIES[form.category];
      const status = statusOverride || (form.status === 'Active' ? 'Available' : form.status);

      const allFeatures = [
        ...features,
        form.parking && form.parking !== 'None' && form.parking !== 'No Parking' ? form.parking : null,
        form.garden && form.garden !== 'None' ? form.garden : null,
      ].filter(Boolean);

      const fd = new FormData();
      fd.append('location', JSON.stringify(parsePin(form.mapQuery)));
      const inputs = new FormData(formRef.current);
      if (inputs.has('customCategory')) fd.append('category', inputs.get('customCategory'));
      if (inputs.has('landlord')) fd.append('landlord', inputs.get('landlord'));
      if (inputs.get('floorPlan')?.size) fd.append('floorPlan', inputs.get('floorPlan'));
      fd.append('parking', form.parking);
      fd.append('garden', form.garden);
      if (!allFeatures.length) fd.append('features', '');
      fd.append('title', form.title.trim());
      fd.append('description', form.description.trim());
      fd.append('price', String(Number(form.price) || 0));
      fd.append('priceFrequency', form.priceFrequency);
      fd.append('listingType', mapping.listingType);
      fd.append('propertyType', form.propertyType);
      fd.append('status', status);
      fd.append('bedrooms', String(Number(form.bedrooms) || 0));
      fd.append('bathrooms', String(Number(form.bathrooms || 0)));
      fd.append('receptions', String(Number(form.receptions || 0)));
      if (form.areaSqFt) fd.append('areaSqFt', String(Number(form.areaSqFt)));
      if (form.epcRating) fd.append('epcRating', form.epcRating);
      if (form.tenure) fd.append('tenure', form.tenure);
      fd.append('featured', form.featured ? 'true' : 'false');
      fd.append(
        'address',
        JSON.stringify({
          street: form.street.trim(),
          area: form.area,
          city: form.city.trim(),
          postcode: form.postcode.trim().toUpperCase(),
        }),
      );
      [...new Set(allFeatures)].forEach((f) => fd.append('features', f));
      imagesToRemove.forEach((url) => fd.append('imagesToRemove', url));
      imageFiles.forEach((file) => fd.append('images', file));

      const { data: saved } = await api.put(`/admin/properties/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      markSaved();
      formRef.current?.closest('.admin-main')?.scrollTo({ top: 0 });
      setProperty(saved.data);
      setExistingImages(saved.data.images);
      setImagesToRemove([]);
      setImageFiles([]);
      setForm(prev => ({ ...prev, status }));
      setBanner({ type: 'success', text: 'Property updated successfully.' });
    } catch (error) {
      setBanner({
        type: 'error',
        text: apiErrorMessage(error, 'Could not save changes. Please try again.'),
      });
      formRef.current?.closest('.admin-main')?.scrollTo({ top: 0 });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await api.delete(`/admin/properties/${id}`);
      navigate('/all-properties', { replace: true });
    } catch (error) {
      setBanner({
        type: 'error',
        text: apiErrorMessage(error, 'Could not delete this property.'),
      });
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  }

  const handlePublishClick = (e) => {
    e.preventDefault();
    if (validate()) submit();
    else requestAnimationFrame(() => formRef.current?.querySelector('.addprop-input--error')?.focus());
  };

  const handleDraftClick = () => {
    if (validate()) submit('Draft');
    else requestAnimationFrame(() => formRef.current?.querySelector('.addprop-input--error')?.focus());
  };

  const fieldError = (name) =>
    errors[name] ? <span className="addprop-field__hint" role="alert" style={{ color: 'var(--danger)' }}>{errors[name]}</span> : null;

  if (!property || property._id !== id) {
    return (
      <div className="admin-root min-h-[1024px] flex">
        <AdminSidebar />
        <div className="admin-main flex-1 flex flex-col min-w-0">
        <AdminTop title="Edit property" />
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
            <h1 className="text-3xl font-bold text-gray-900">{banner?.text || 'Loading property…'}</h1>
            {banner && <button onClick={() => navigate('/all-properties')}>Back to listings</button>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <AdminSidebar />

      <div className="admin-main flex-1 flex flex-col min-w-0">
        <AdminTop title="Edit property" />
        <header className="addprop-head">
          <div>
            <h1 className="addprop-title">Edit Property</h1>
            <p className="addprop-subtitle">
              Editing {property?.title || 'property'}. Save your changes when you’re ready.
            </p>
          </div>
        </header>

        <form onChangeCapture={markDirty} ref={formRef} className="addprop-body" onSubmit={handlePublishClick} noValidate>
          {banner && (
            <div className={`addprop-alert addprop-alert--${banner.type}`} role={banner.type === 'error' ? 'alert' : 'status'}>
              {banner.text}
            </div>
          )}

          <div className="addprop-grid addprop-grid--2">
            <div className="addprop-card">
              <h2 className="addprop-card__title">Property Details</h2>
                  <PropertyAssignment property={property} />

              <div className="addprop-field">
                <label htmlFor="edit-title" className="addprop-field__label">Property Title <span>*</span></label>
                <input
                  id="edit-title" name="title" type="text"
                  className={`addprop-input ${errors.title ? 'addprop-input--error' : ''}`}
                  value={form.title} onChange={set('title')}
                />
                {fieldError('title')}
              </div>

              <div className="addprop-field">
                <label htmlFor="edit-desc" className="addprop-field__label">Description <span>*</span></label>
                <textarea
                  id="edit-desc" name="description" rows={4}
                  className={`addprop-textarea ${errors.description ? 'addprop-input--error' : ''}`}
                  value={form.description} onChange={set('description')}
                />
                {fieldError('description')}
              </div>

              <div className="addprop-grid addprop-grid--3">
                <div className="addprop-field">
                  <label htmlFor="edit-category" className="addprop-field__label">Property Category <span>*</span></label>
                  <select id="edit-category" name="category" className="addprop-select" value={form.category} onChange={set('category')}>
                    {Object.keys(CATEGORIES).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-type" className="addprop-field__label">Property Type <span>*</span></label>
                  <select id="edit-type" className="addprop-select" value={form.propertyType} onChange={set('propertyType')}>
                    {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {fieldError('propertyType')}
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-price" className="addprop-field__label">Price (₹) <span>*</span></label>
                  <input
                    id="edit-price" name="price" type="number" min="0"
                    className={`addprop-input ${errors.price ? 'addprop-input--error' : ''}`}
                    value={form.price} onChange={set('price')}
                  />
                  {fieldError('price')}
                </div>
              </div>

              <div className="addprop-grid addprop-grid--2">
                <div className="addprop-field">
                  <label htmlFor="edit-frequency" className="addprop-field__label">Price Type</label>
                  <select id="edit-frequency" className="addprop-select" value={form.priceFrequency} onChange={set('priceFrequency')}>
                    <option value="total">Total price (₹)</option>
                    <option value="pcm">Per calendar month (₹/month)</option>
                    <option value="pw">Per week (₹/week)</option>
                  </select>
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-status" className="addprop-field__label">Listing Status</label>
                  <select id="edit-status" className="addprop-select" value={form.status} onChange={set('status')}>
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="addprop-card">
              <h2 className="addprop-card__title">Location</h2>

              <div className="addprop-grid addprop-grid--2">
                <div className="addprop-field">
                  <label htmlFor="edit-street" className="addprop-field__label">Street Address <span>*</span></label>
                  <input id="edit-street" name="street" type="text"
                    className={`addprop-input ${errors.street ? 'addprop-input--error' : ''}`}
                    value={form.street} onChange={set('street')} />
                  {fieldError('street')}
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-postcode" className="addprop-field__label">Postcode <span>*</span></label>
                  <input id="edit-postcode" name="postcode" type="text"
                    className={`addprop-input ${errors.postcode ? 'addprop-input--error' : ''}`}
                    value={form.postcode} onChange={set('postcode')} />
                  {fieldError('postcode')}
                </div>
              </div>
              <PropertyLocation form={form} set={set} fieldError={fieldError} prefix="edit" />
          
            </div>

            <div className="addprop-card">
              <h2 className="addprop-card__title">Specifications &amp; Features</h2>

              <div className="addprop-grid addprop-grid--3">
                <div className="addprop-field">
                  <label htmlFor="edit-beds" className="addprop-field__label">Bedrooms</label>
                  <input id="edit-beds" type="number" min="0" className="addprop-input" value={form.bedrooms} onChange={set('bedrooms')} />
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-baths" className="addprop-field__label">Bathrooms</label>
                  <input id="edit-baths" type="number" min="0" className="addprop-input" value={form.bathrooms} onChange={set('bathrooms')} />
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-receptions" className="addprop-field__label">Reception Rooms</label>
                  <input id="edit-receptions" type="number" min="0" className="addprop-input" value={form.receptions} onChange={set('receptions')} />
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-sqft" className="addprop-field__label">Property Area (sq ft)</label>
                  <input id="edit-sqft" type="number" min="0" className="addprop-input" value={form.areaSqFt} onChange={set('areaSqFt')} />
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-parking" className="addprop-field__label">Parking</label>
                  <select id="edit-parking" className="addprop-select" value={form.parking} onChange={set('parking')}>
                    {PARKING_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-garden" className="addprop-field__label">Garden</label>
                  <select id="edit-garden" className="addprop-select" value={form.garden} onChange={set('garden')}>
                    {GARDEN_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="addprop-grid addprop-grid--2">
                <div className="addprop-field">
                  <label htmlFor="edit-epc" className="addprop-field__label">EPC Rating</label>
                  <select id="edit-epc" className="addprop-select" value={form.epcRating} onChange={set('epcRating')}>
                    {EPC_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="addprop-field">
                  <label htmlFor="edit-tenure" className="addprop-field__label">Tenure</label>
                  <select id="edit-tenure" className="addprop-select" value={form.tenure} onChange={set('tenure')}>
                    {TENURE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div className="addprop-checks">
                {FEATURE_OPTIONS.map((feature) => (
                  <label key={feature} className="addprop-check">
                    <input
                      type="checkbox"
                      checked={features.includes(feature)}
                      onChange={() => toggleFeature(feature)}
                    />
                    <span>{feature}</span>
                  </label>
                ))}
                <label className="addprop-check">
                  <input type="checkbox" checked={form.featured} onChange={set('featured')} />
                  <span>Featured Listing — highlight on the homepage</span>
                </label>
              </div>
            </div>

            <div className="addprop-card">
              <h2 className="addprop-card__title">Property Images</h2>

              <label htmlFor="edit-upload-input" className="addprop-upload">
                <AdminIcon name="publish" size={19} />
                <span className="addprop-upload__main">Upload additional images</span>
                <span className="addprop-upload__sub">JPG, PNG or WebP — up to 10 images, 10 MB each</span>
              </label>
              <input
                id="edit-upload-input"
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleFiles}
              />

              {existingImages.length > 0 && (
                <div className="addprop-previews">
                  {existingImages.map((url, i) => (
                    <div key={url} className="addprop-preview">
                      <img src={propertyImage({ images: [url] })} alt={`Existing image ${i + 1}`} />
                      <button type="button" className="addprop-preview__remove" onClick={() => removeExistingImage(url)}>
                        <AdminIcon name="delete" size={19} />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {previews.length > 0 && (
                <div className="addprop-previews">
                  {previews.map(({ file, url }, i) => (
                    <div key={`${file.name}-${i}`} className="addprop-preview">
                      <img src={url} alt={file.name} />
                      <button type="button" className="addprop-preview__remove" onClick={() => removeImage(i)}>
                        <AdminIcon name="delete" size={19} />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="addprop-actions">
            <button type="button" id="save-draft-btn" className="addprop-btn addprop-btn--draft" onClick={handleDraftClick} disabled={submitting}>
              <AdminIcon name="save" size={19} />
              {submitting ? 'Saving…' : 'Save Draft'}
            </button>
            <button type="submit" id="publish-property-btn" className="addprop-btn addprop-btn--publish" disabled={submitting}>
              <AdminIcon name="publish" size={19} />
              {submitting ? 'Publishing…' : 'Save Changes'}
            </button>
            <button type="button" id="delete-property-btn" className="addprop-btn addprop-btn--danger" onClick={() => setShowDeleteConfirm(true)}>
              <AdminIcon name="delete" size={19} />
              Delete Property
            </button>
          </div>
        </form>

        {/* Delete confirmation modal */}
        {showDeleteConfirm && (
          <dialog ref={node => { if (node && !node.open) node.showModal(); }} onCancel={() => setShowDeleteConfirm(false)} className="addprop-modal-overlay" aria-label="Confirm delete property">
            <div className="addprop-modal">
              <AdminIcon name="warning" size={32} />
              <h3 className="addprop-modal__title">Delete Property?</h3>
              <p className="addprop-modal__text">
                Are you sure you want to remove <strong>{form.title}</strong>?
              </p>
              <div className="addprop-modal__actions">
                <button type="button" className="addprop-btn addprop-btn--draft" onClick={() => setShowDeleteConfirm(false)}>
                  Cancel
                </button>
                <button type="button" id="confirm-delete-btn" className="addprop-btn addprop-btn--danger" onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Deleting…' : 'Confirm Delete'}
                </button>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </div>
  );
}
