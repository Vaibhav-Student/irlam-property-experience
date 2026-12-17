import PropertyLocation from './PropertyLocation';
import { parsePin } from '../../shared/utils/propertyLocation';
import { useUnsavedChanges } from './adminData';
import AdminIcon from '../../shared/components/AdminIcon';
import { useAuth } from '../../shared/context/useAuth';
import PropertyAssignment from './PropertyAssignment';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar, { AdminTop } from '../../shared/components/AdminSidebar';
import api, { apiErrorMessage } from '../../shared/services/api';
import '../../shared/styles/AdminLayout.css';
import './AddNewProperty.css';

/**
 * Add New Property — working admin form.
 * Posts multipart form data (fields + uploaded images) to
 * POST /api/admin/properties; "Save Draft" saves with status Draft,
 * "Publish Property" asks for confirmation then publishes.
 * Page styles: s../../shared/styles/AddNewProperty.css (+ AdminLayout.css)
 */

const CATEGORIES = {
  'Residential For Sale': { listingType: 'residential-sale', priceFrequency: 'total' },
  'Residential To Let': { listingType: 'residential-rent', priceFrequency: 'pcm' },
  'Commercial For Sale': { listingType: 'commercial-sale', priceFrequency: 'total' },
  'Commercial To Let': { listingType: 'commercial-rent', priceFrequency: 'pcm' },
  'Land & Development': { listingType: 'commercial-sale', priceFrequency: 'total' },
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

const INITIAL = {
  title: '',
  description: '',
  category: 'Residential For Sale',
  propertyType: 'Semi-Detached',
  price: '',
  priceFrequency: 'total',
  street: '',
  area: 'Bodakdev', city: 'Ahmedabad',
  postcode: '',
  bedrooms: '',
  bathrooms: '',
  receptions: '',
  areaSqFt: '',
  parking: 'Driveway (2 Cars)',
  garden: 'Private Rear Garden',
  epcRating: 'C',
  tenure: 'Freehold',
  mapQuery: '',
  status: 'Active',
  featured: false,
};

export default function AddNewProperty() {
  const { markDirty } = useUnsavedChanges();
  const { user } = useAuth();
  const formRef = useRef(null);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL);
  const [features, setFeatures] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null); // { type:'error'|'success', text }
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const previews = useMemo(
    () => imageFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [imageFiles],
  );

  useEffect(() => () => previews.forEach(item => URL.revokeObjectURL(item.url)), [previews]);

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'category') {
      const mapping = CATEGORIES[value];
      if (mapping) {
        setForm((prev) => ({
          ...prev,
          [field]: value,
          priceFrequency: mapping.priceFrequency,
          tenure: mapping.listingType.includes('rent') ? 'N/A' : prev.tenure === 'N/A' ? 'Freehold' : prev.tenure,
          propertyType:
            value === 'Land & Development'
              ? 'Land'
              : prev.propertyType === 'Land'
                ? 'Semi-Detached'
                : prev.propertyType,
        }));
      }
    }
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

  const removeImage = (index) =>
    setImageFiles((prev) => prev.filter((_, i) => i !== index));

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
      const status =
        statusOverride ||
        (form.status === 'Active' ? 'Available' : form.status);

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

      fd.append('agent', JSON.stringify({ name: user.name, phone: user.phone, email: user.email }));
      [...new Set(allFeatures)].forEach((f) => fd.append('features', f));
      imageFiles.forEach((file) => fd.append('images', file));

      await api.post('/admin/properties', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      navigate(`/all-properties?created=1`, { replace: true });
    } catch (error) {
      setBanner({
        type: 'error',
        text: apiErrorMessage(
          error,
          'Could not save this property. Please check the form and try again.',
        ),
      });
      formRef.current?.closest('.admin-main')?.scrollTo({ top: 0 });
    } finally {
      setSubmitting(false);
      setShowConfirm(false);
    }
  }

  const handlePublishClick = (e) => {
    e.preventDefault();
    if (validate()) setShowConfirm(true);
    else requestAnimationFrame(() => formRef.current?.querySelector('.addprop-input--error')?.focus());
  };

  const handleDraftClick = () => {
    if (validate()) submit('Draft');
    else requestAnimationFrame(() => formRef.current?.querySelector('.addprop-input--error')?.focus());
  };

  const fieldError = (name) =>
    errors[name] ? <span className="addprop-field__hint" role="alert" style={{ color: 'var(--danger)' }}>{errors[name]}</span> : null;

  return (
    <div className="admin-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <AdminSidebar />

      <div className="admin-main flex-1 flex flex-col min-w-0">
        <AdminTop title="New property" />
        <header className="addprop-head">
          <div>
            <h1 className="addprop-title">Add New Property</h1>
            <p className="addprop-subtitle">
              Create a listing for the Irlam Local website — publish it straight away or save it as a draft.
            </p>
          </div>
        </header>

        <form onChangeCapture={markDirty} ref={formRef} className="addprop-body" onSubmit={handlePublishClick} noValidate>
          {banner && (
            <div className={`addprop-alert addprop-alert--${banner.type}`} role={banner.type === 'error' ? 'alert' : 'status'}>
              {banner.text}
            </div>
          )}

          {/* Property Details */}
          <section className="addprop-card" aria-label="Property details">
            <h2 className="addprop-card__title">
              <AdminIcon name="home_work" size={19} />
              Property Details
            </h2>
                  <PropertyAssignment />
            <div className="addprop-field">
              <label htmlFor="prop-title" className="addprop-field__label">Property Title <span>*</span></label>
              <input
                id="prop-title" name="title" type="text" placeholder="e.g. 3 Bedroom Extended Semi-Detached Home on C.G. Road"
                className={`addprop-input ${errors.title ? 'addprop-input--error' : ''}`}
                value={form.title} onChange={set('title')}
              />
              {fieldError('title')}
            </div>
            <div className="addprop-field">
              <label htmlFor="prop-desc" className="addprop-field__label">Description <span>*</span></label>
              <textarea
                id="prop-desc" name="description" rows={4}
                placeholder="Describe key rooms, recent refurbishments, nearby schools, and transport links..."
                className={`addprop-textarea ${errors.description ? 'addprop-input--error' : ''}`}
                value={form.description} onChange={set('description')}
              />
              {fieldError('description')}
            </div>
            <div className="addprop-grid addprop-grid--3">
              <div className="addprop-field">
                <label htmlFor="prop-category" className="addprop-field__label">Property Category <span>*</span></label>
                <select id="prop-category" name="category" className="addprop-select" value={form.category} onChange={set('category')}>
                  {Object.keys(CATEGORIES).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="addprop-field">
                <label htmlFor="prop-type" className="addprop-field__label">Property Type <span>*</span></label>
                <select id="prop-type" className="addprop-select" value={form.propertyType} onChange={set('propertyType')}>
                  {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {fieldError('propertyType')}
              </div>
              <div className="addprop-field">
                <label htmlFor="prop-price" className="addprop-field__label">Price (₹) <span>*</span></label>
                <input
                  id="prop-price" name="price" type="number" min="0" placeholder="e.g. 325000"
                  className={`addprop-input ${errors.price ? 'addprop-input--error' : ''}`}
                  value={form.price} onChange={set('price')}
                />
                {fieldError('price')}
              </div>
            </div>
            <div className="addprop-grid addprop-grid--2">
              <div className="addprop-field">
                <label htmlFor="prop-price-frequency" className="addprop-field__label">Price Type</label>
                <select id="prop-price-frequency" className="addprop-select" value={form.priceFrequency} onChange={set('priceFrequency')}>
                  <option value="total">Total price (₹)</option>
                  <option value="pcm">Per calendar month (₹/month)</option>
                  <option value="pw">Per week (₹/week)</option>
                </select>
              </div>
              <div className="addprop-field">
                <label htmlFor="prop-status" className="addprop-field__label">Property Status</label>
                <select id="prop-status" className="addprop-select" value={form.status} onChange={set('status')}>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Under Offer">Under Offer</option>
                  <option value="Let Agreed">Let Agreed</option>
                </select>
              </div>
            </div>
          </section>

          {/* Location */}
          <section className="addprop-card" aria-label="Location">
            <h2 className="addprop-card__title">
              <AdminIcon name="location_on" size={19} />
              Location
            </h2>
            <div className="addprop-grid addprop-grid--2">
              <div className="addprop-field">
                <label htmlFor="prop-address" className="addprop-field__label">Street Address <span>*</span></label>
                <input id="prop-address" name="address" type="text" placeholder="e.g. 142 C.G. Road" className={`addprop-input ${errors.street ? 'addprop-input--error' : ''}`} value={form.street} onChange={set('street')} />
                {fieldError('street')}
              </div>
              <div className="addprop-field">
                <label htmlFor="prop-postcode" className="addprop-field__label">Postcode <span>*</span></label>
                <input id="prop-postcode" name="postcode" type="text" placeholder="e.g. 380054" className={`addprop-input ${errors.postcode ? 'addprop-input--error' : ''}`} value={form.postcode} onChange={set('postcode')} />
                {fieldError('postcode')}
              </div>
            </div>
            <PropertyLocation form={form} set={set} fieldError={fieldError} prefix="prop" />
          </section>

          {/* Specifications */}
          <section className="addprop-card" aria-label="Specifications">
            <h2 className="addprop-card__title">
              <AdminIcon name="straighten" size={19} />
              Specifications &amp; Features
            </h2>
            <div className="addprop-grid addprop-grid--3">
              <div className="addprop-field">
                <label htmlFor="spec-beds" className="addprop-field__label">Bedrooms</label>
                <input id="spec-beds" type="number" min="0" className="addprop-input" value={form.bedrooms} onChange={set('bedrooms')} />
              </div>
              <div className="addprop-field">
                <label htmlFor="spec-baths" className="addprop-field__label">Bathrooms</label>
                <input id="spec-baths" type="number" min="0" className="addprop-input" value={form.bathrooms} onChange={set('bathrooms')} />
              </div>
              <div className="addprop-field">
                <label htmlFor="spec-receptions" className="addprop-field__label">Reception Rooms</label>
                <input id="spec-receptions" type="number" min="0" className="addprop-input" value={form.receptions} onChange={set('receptions')} />
              </div>
            </div>
            <div className="addprop-grid addprop-grid--3">
              <div className="addprop-field">
                <label htmlFor="spec-area" className="addprop-field__label">Property Area (sq ft)</label>
                <input id="spec-area" type="number" min="0" placeholder="e.g. 1240" className="addprop-input" value={form.areaSqFt} onChange={set('areaSqFt')} />
              </div>
              <div className="addprop-field">
                <label htmlFor="spec-parking" className="addprop-field__label">Parking</label>
                <select id="spec-parking" className="addprop-select" value={form.parking} onChange={set('parking')}>
                  {['Driveway (2 Cars)', 'Garage & Driveway', 'Allocated Bay', 'On-Street Parking', 'No Parking'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="addprop-field">
                <label htmlFor="spec-garden" className="addprop-field__label">Garden</label>
                <select id="spec-garden" className="addprop-select" value={form.garden} onChange={set('garden')}>
                  {['Private Rear Garden', 'Front & Rear Gardens', 'South-Facing Courtyard', 'Communal Grounds', 'None'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <div className="addprop-grid addprop-grid--2">
              <div className="addprop-field">
                <label htmlFor="prop-epc" className="addprop-field__label">EPC Rating</label>
                <select id="prop-epc" className="addprop-select" value={form.epcRating} onChange={set('epcRating')}>
                  {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Exempt'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="addprop-field">
                <label htmlFor="prop-tenure" className="addprop-field__label">Tenure</label>
                <select id="prop-tenure" className="addprop-select" value={form.tenure} onChange={set('tenure')}>
                  {['Freehold', 'Leasehold', 'Share of Freehold', 'N/A'].map((o) => <option key={o} value={o}>{o}</option>)}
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
                <input id="prop-featured" type="checkbox" checked={form.featured} onChange={set('featured')} />
                <span>Featured Listing — highlight on the homepage</span>
              </label>
            </div>
          </section>

          {/* Media */}
          <section className="addprop-card" aria-label="Property images">
            <h2 className="addprop-card__title">
              <AdminIcon name="image" size={19} />
              Property Images
            </h2>
            <label htmlFor="media-upload-input" className="addprop-upload">
              <AdminIcon name="publish" size={19} />
              <span className="addprop-upload__main">Click to upload property images</span>
              <span className="addprop-upload__sub">JPG, PNG or WebP — up to 10 images, 10 MB each</span>
            </label>
            <input
              id="media-upload-input"
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleFiles}
            />
            {previews.length > 0 && (
              <div className="addprop-previews">
                {previews.map(({ file, url }, i) => (
                  <div key={`${file.name}-${i}`} className="addprop-preview">
                    <img src={url} alt={file.name} />
                    <button
                      type="button"
                      className="addprop-preview__remove"
                      onClick={() => removeImage(i)}
                      aria-label={`Remove ${file.name}`}
                    >
                      <AdminIcon name="delete" size={19} />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="addprop-actions">
            <button
              type="button"
              id="save-draft-btn"
              className="addprop-btn addprop-btn--draft"
              onClick={handleDraftClick}
              disabled={submitting}
            >
              <AdminIcon name="save" size={19} />
              {submitting ? 'Saving…' : 'Save Draft'}
            </button>
            <button
              type="submit"
              id="publish-property-btn"
              className="addprop-btn addprop-btn--publish"
              disabled={submitting}
            >
              <AdminIcon name="publish" size={19} />
              Publish Property
            </button>
          </div>
        </form>
      </div>

      {/* Publish confirmation modal */}
      {showConfirm && (
        <dialog ref={node => { if (node && !node.open) node.showModal(); }} onCancel={() => setShowConfirm(false)} className="addprop-modal-overlay" aria-label="Confirm property publication">
          <div className="addprop-modal">
            <AdminIcon name="check_circle" size={32} />
            <h3 className="addprop-modal__title">Confirm Property Publication</h3>
            <p className="addprop-modal__text">
              Ready to publish “{form.title}” to the Irlam Local Property Experience website?
            </p>
            <div className="addprop-modal__summary">
              <span><strong>Category:</strong> {form.category} · {form.propertyType}</span>
              <span><strong>Price:</strong> ₹{Number(form.price || 0).toLocaleString('en-IN')}{form.priceFrequency === 'pcm' ? ' /month' : form.priceFrequency === 'pw' ? ' /week' : ''}</span>
              <span><strong>Address:</strong> {form.street}, {form.area} {form.postcode.toUpperCase()}</span>
              <span><strong>Status:</strong> {form.status === 'Active' ? 'Available (published)' : form.status}</span>
              <span><strong>Images:</strong> {imageFiles.length ? `${imageFiles.length} uploaded` : 'None — you can add photos later'}</span>
            </div>
            <div className="addprop-modal__actions">
              <button
                type="button"
                className="addprop-btn addprop-btn--draft"
                onClick={() => setShowConfirm(false)}
                disabled={submitting}
              >
                Review Form
              </button>
              <button
                type="button"
                id="confirm-publish-btn"
                className="addprop-btn addprop-btn--publish"
                onClick={() => submit()}
                disabled={submitting}
              >
                {submitting ? 'Publishing…' : 'Confirm & View All'}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}








