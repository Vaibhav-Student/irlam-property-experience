import PropertyMap from '../../shared/components/PropertyMap';
import { whatsappLink } from '../../shared/utils/whatsapp';
import PropertyActions from './PropertyActions';
import LiveListings from './LiveListings';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useResource from '../../shared/services/useResource';
import PropertyRequest from '../bookings/PropertyRequest';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';
import CustomerPage from '../../shared/components/CustomerPage';
import Icon from '../../shared/components/AdminIcon';

export default function PropertyDetails() {
  const { id } = useParams();
  if (!id || id === 'view') return <LiveListings />;
  return <Detail key={id} id={id} />;
}

function Detail({ id }) {
  const [request,setRequest] = useState(null);
  const { data: site } = useResource('/content/settings');
  const { data:property, similar:allProperties = [], error, reload } = useResource('/properties/' + encodeURIComponent(id));
  if (error || !property) return (
    <CustomerPage title="Property details">
      {error ? <div role="alert">{error} <button onClick={reload}>Retry</button> · <Link to="/listings">All listings</Link></div>
        : <p role="status">Loading.</p>}
    </CustomerPage>
  );
  const agent = property.agent?.name?.trim() || 'Agency team';
  const message = 'Hello, I am interested in ' + property.title + ' (ref ' + property._id + '). Is it available?';
  const chat = whatsappLink(property.agent?.whatsapp, message) || whatsappLink(site?.whatsappNumber, message);
  const mainImage = propertyImage(property);

  return (
    <CustomerPage title={property.title}
      description={[property.address?.street,property.address?.area,property.address?.city].filter(Boolean).join(', ')}
      actions={<strong className="co-price">{formatPrice(property)}</strong>}>
        <div className="co-detail">
          <Link to="/listings">All listings</Link>
          <section className="mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 min-w-0">
                <PropertyActions property={property} />
                <img src={mainImage} alt={property.title} className="w-full h-[400px] object-cover rounded-lg" />

                <div className="mt-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Property Description</h2>
                  <p className="text-gray-700 leading-relaxed">{property.description}</p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Specifications</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bedrooms</span>
                        <span className="font-medium">{property.bedrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bathrooms</span>
                        <span className="font-medium">{property.bathrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Property Type</span>
                        <span className="font-medium">{property.propertyType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status</span>
                        <span className="font-medium">{property.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Location</h3>
                    <p className="text-gray-600">{[property.address?.street, property.address?.area, property.address?.city, property.address?.postcode].filter(Boolean).join(', ')}</p>
                    <PropertyMap address={property.address} location={property.location} title={property.title} />
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span aria-hidden="true" className="grid place-items-center w-16 h-16 rounded-full bg-deep-navy text-white font-bold">
                      {agent.split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase()}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-gray-500 uppercase">Agent</p>
                      <p className="font-bold text-gray-900">{agent}</p>
                      <p className="text-sm text-gray-600">Property enquiries</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    {chat && <a className="cp-btn w-full" href={chat} target="_blank" rel="noreferrer">Ask about this property on WhatsApp</a>}
                    <button disabled={!['Available','Under Offer'].includes(property.status)} onClick={() => setRequest("viewings")} className="w-full py-3 px-4 rounded-lg border border-gray-200 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                      <Icon name="calendar_today"/>
                      {['Available','Under Offer'].includes(property.status) ? 'Book a Viewing' : 'Viewings unavailable'}
                    </button>
                    <button onClick={() => setRequest("enquiries")} className="w-full py-3 px-4 rounded-lg cp-primary text-center font-medium hover:bg-yellow-700 flex items-center justify-center gap-2">
                      <Icon name="mail"/>
                      Make an Enquiry
                    </button>
                    {request && <PropertyRequest key={request + property._id} type={request} property={property._id} close={() => setRequest(null)} />}
                  </div>
                </div>
              </aside>
            </div>
          </section>

          <section id="similar-properties" className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Properties</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {!allProperties.length && <p>No similar properties available.</p>}
                {allProperties.map((p) => (
                  <article key={p._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                      <img src={propertyImage(p)} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <span className="text-sm font-bold text-gray-900">{formatPrice(p)}</span>
                      <h3 className="font-medium text-gray-900">{p.title}</h3>
                      <p className="text-sm text-gray-600">{p.address?.street}, {p.address?.area}</p>
                    </div>
                    <footer className="p-4 border-t border-gray-200">
                      <Link to={`/property/${p._id}`} className="text-sm font-medium text-gray-900 hover:text-yellow-600">View Details</Link>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
    </CustomerPage>
  );
}