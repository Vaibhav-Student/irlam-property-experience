import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import AreaListings from '../../shared/components/AreaListings';
import PropertyMap from '../../shared/components/PropertyMap';
import './NearbyLocations.css';

const locations = [
  {
    name: 'Irlam', region: 'Greater Manchester',
    note: 'Try the journey to Irlam station on Station Road, then take a walk through Princes Park on Liverpool Road.',
    link: '/irlam-area-guide', label: 'Irlam area guide',
  },
  {
    name: 'Cadishead', region: 'Greater Manchester',
    note: 'Visit Cadishead Park on Liverpool Road and compare the walk from your viewing with the route to the recreation ground on Lord\'s Street.',
    link: '/cadishead-area-guide', label: 'Cadishead area guide',
  },
  {
    name: 'Rixton', region: 'Warrington',
    note: 'Plan a stop at Rixton Claypits Local Nature Reserve. Check the council guide for access information before you visit.',
    link: 'https://www.warrington.gov.uk/rixton-claypits-local-nature-reserve', label: 'Rixton Claypits visitor information',
  },
  {
    name: 'Culcheth', region: 'Warrington',
    note: 'Explore Culcheth Linear Park between viewings. Check the route from the property to the park entrance before setting out.',
    link: 'https://www.warrington.gov.uk/culcheth-linear-park', label: 'Culcheth Linear Park guide',
  },
  {
    name: 'Flixton', region: 'Greater Manchester',
    note: 'Use Flixton station on Flixton Road as a starting point. Compare train times with your usual commute and check step-free access.',
    link: 'https://www.nationalrail.co.uk/stations/flixton/', label: 'Flixton station and departures',
  },
  {
    name: 'Urmston', region: 'Greater Manchester',
    note: 'Start at Urmston station on Flixton Road. Check return services for your evening journey and explore nearby shops on foot.',
    link: 'https://www.nationalrail.co.uk/stations/urmston/', label: 'Urmston station and departures',
  },
];

const amenities = ['Schools', 'Transport', 'Shops', 'Restaurants', 'Parks', 'Attractions'];

export default function NearbyLocations() {
  const [params] = useSearchParams();
  const selected = params.get('area')?.trim().toLowerCase();
  const place = locations.find(item => item.name.toLowerCase() === selected) || locations[0];
  const { name, region, link, label } = place;

  useEffect(() => {
    const previous = document.title;
    document.title = name + ' | Nearby Locations | Irlam Local Property Experience';
    return () => { document.title = previous; };
  }, [name]);

  return <CustomerPage showFooter title="Nearby Locations"
    description="Choose an area to explore local amenities, directions and available properties."
    actions={<Link className="cp-btn" to="/advanced-property-search">Search all areas</Link>}>
    <nav className="nearby-areas" aria-label="Choose a location">
      {locations.map(item => <Link key={item.name} to={'?area=' + item.name}
        aria-current={item === place ? 'location' : undefined}
        className={item === place ? 'cp-btn cp-primary' : 'cp-btn'}>
        {item.name}
      </Link>)}
    </nav>
    <div className="nearby-overview">
      <section className="cp-panel" aria-live="polite">
        <span className="co-note">{region}</span>
        <h2>{name}</h2>
        <p>{place.note}</p>
        {link.startsWith('/') ? <Link className="underline" to={link}>{label}</Link>
          : <a className="underline" href={link} target="_blank" rel="noreferrer">{label}</a>}
        <h3>Find nearby on Google Maps</h3>
        <div className="nearby-amenities">
          {amenities.map(item => <a key={item} className="cp-btn"
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item + ' near ' + name + ', ' + region + ', UK')}
            target="_blank" rel="noreferrer">{item}</a>)}
        </div>
      </section>
      <section className="cp-panel">
        <h2>Map of {name}</h2>
        <PropertyMap key={name} title={name} address={{ area: name, city: region + ', UK' }} />
      </section>
    </div>
    <AreaListings area={name} />
    <div className="cp-actions">
      <Link className="cp-btn cp-primary" to="/contact-us">Contact the agency</Link>
      <Link className="cp-btn" to="/property-valuation-request">Request a valuation</Link>
    </div>
  </CustomerPage>;
}
