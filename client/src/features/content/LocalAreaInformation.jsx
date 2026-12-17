import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import PropertyMap from '../../shared/components/PropertyMap';
import AreaListings from '../../shared/components/AreaListings';
import canal from '../../shared/assets/area_irlam_canal.jpg';
import park from '../../shared/assets/area_cadishead_park.jpg';
import './LocalAreaInformation.css';

const areas = [
  {
    name: 'Irlam', image: canal, park: 'Princes Park',
    parkUrl: 'https://www.salford.gov.uk/princesparkirlam',
    description: 'Explore the streets around Irlam station, then follow Liverpool Road to Princes Park and the leisure centre.',
  },
  {
    name: 'Cadishead', image: park, park: 'Cadishead Park',
    parkUrl: 'https://www.salford.gov.uk/cadishead-park',
    description: "Plan a walk from Cadishead Park on Liverpool Road to the recreation ground on Lord's Street.",
  },
];

export default function LocalAreaInformation() {
  const [params] = useSearchParams();
  const selected = params.get('area')?.trim().toLowerCase();
  const area = areas.find(item => item.name.toLowerCase() === selected) || areas[0];
  const { name } = area;
  const services = [
    ['Schools', 'Look up local schools and colleges by name or postcode.', 'Salford school finder', 'https://www.salford.gov.uk/schools-and-learning/schools-and-college-finder/'],
    ['Rail travel', 'Check departures, station facilities and accessibility for your commute.', 'Irlam station', 'https://www.nationalrail.co.uk/stations/irlam/'],
    ['Parks', 'Check facilities and access before visiting the park on Liverpool Road.', area.park, area.parkUrl],
    ['Libraries', 'Find opening hours, computer access and community activities.', 'Find a library', 'https://salfordcommunityleisure.co.uk/find-a-library/'],
    ['Swimming', 'Explore sessions at Irlam and Cadishead Leisure Centre.', 'Swimming sessions', 'https://salfordcommunityleisure.co.uk/sports/swimming/'],
    ['Everyday essentials', 'Explore shops, restaurants and transport links around ' + name + '.', 'Nearby locations', '/nearby-locations?area=' + name],
  ];

  useEffect(() => {
    const previous = document.title;
    document.title = name + ' | Local Area Information | Irlam Local Property Experience';
    return () => { document.title = previous; };
  }, [name]);

  return <CustomerPage showFooter title="Local Area Information"
    actions={<Link className="cp-btn" to="/area-guides">All published guides</Link>}>
    <nav aria-label="Select a neighbourhood" className="local-choices">
      {areas.map(item => <Link key={item.name} className={'cp-btn' + (area === item ? ' cp-primary' : '')}
        aria-current={area === item ? 'location' : undefined} to={'?area=' + item.name}>{item.name}</Link>)}
    </nav>
    <section className="local-profile" aria-live="polite">
      <img src={area.image} alt="" />
      <div>
        <span>Greater Manchester &middot; M44</span>
        <h2>{name}</h2>
        <p>{area.description}</p>
        <Link to={'/' + name.toLowerCase() + '-area-guide'}>Read the {name} guide &rarr;</Link>
      </div>
    </section>
    <h2>Local services and amenities</h2>
    <div className="local-services">
      {services.map(([title, detail, label, url]) => <article className="cp-panel" key={title}>
        <h3>{title}</h3>
        <p>{detail}</p>
        {url.startsWith('/') ? <Link to={url}>{label} &rarr;</Link> :
          <a href={url} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">&nearr;</span></a>}
      </article>)}
    </div>
    <section className="cp-panel">
      <h2>{name} on the map</h2>
      <PropertyMap key={name} title={name} address={{ area: name, city: 'Greater Manchester, UK' }} />
    </section>
    <AreaListings area={name} />
    <div className="cp-actions">
      <Link className="cp-btn" to={'/residential-properties-for-sale?area=' + name + '&exactArea=1'}>Buy in {name}</Link>
      <Link className="cp-btn" to={'/residential-properties-to-rent?area=' + name + '&exactArea=1'}>Rent in {name}</Link>
      <Link className="cp-btn cp-primary" to="/contact-us">Ask the local team</Link>
    </div>
  </CustomerPage>;
}
