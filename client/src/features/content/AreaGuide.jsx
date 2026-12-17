import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AreaListings from '../../shared/components/AreaListings';
import CustomerPage from '../../shared/components/CustomerPage';
import PropertyMap from '../../shared/components/PropertyMap';
import useResource from '../../shared/services/useResource';
import { propertyImage } from '../../shared/utils/propertyImages';
import './AreaGuide.css';

export default function AreaGuide({ area, image, intro, park, parkUrl, parkLink }) {
  const guides = useResource('/content/area-guide');
  const match = new RegExp('\\b' + area + '\\b', 'i');
  const local = guides.data?.filter(row =>
    [row.category, row.title, row.slug].some(value => match.test(value))
  );
  const cover = local?.find(row => row.coverImage)?.coverImage;

  useEffect(() => {
    const previous = document.title;
    document.title = area + ' Area Guide | Irlam Local Property Experience';
    return () => { document.title = previous; };
  }, [area]);

  return <CustomerPage showFooter title={area + ' Area Guide'}
    actions={<div className="flex flex-wrap gap-3">
      <Link className="cp-btn" to="/area-guides">All area guides</Link>
      <Link className="cp-btn" to={'/nearby-locations?area=' + area}>Nearby locations</Link>
    </div>}>
    <section className="area-intro">
      <img src={cover ? propertyImage({ images: [cover] }) : image} alt="" />
      <div>
        <span>Greater Manchester &middot; M44</span>
        <h2>Living in {area}</h2>
        <p>{intro}</p>
        <a href="#area-listings">Explore local properties &darr;</a>
      </div>
    </section>
    {guides.error && <p role="alert">Agency updates are unavailable. <button onClick={guides.reload}>Retry</button></p>}
    {local?.map(row => <article className="cp-panel" key={row._id}>
      <h2>{row.title}</h2>
      <p className="whitespace-pre-wrap">{row.body || row.summary}</p>
      {!!row.highlights?.length && <ul className="list-disc pl-5 mt-4">
        {row.highlights.map((item, index) => <li key={index}>{item}</li>)}
      </ul>}
    </article>)}
    <div className="cp-grid">
      <section className="cp-panel">
        <h2>Getting around</h2>
        <p>Planning a commute? Check departures and station accessibility before your viewing.</p>
        <a className="inline-block mt-4 underline" href="https://www.nationalrail.co.uk/stations/irlam/">Irlam station on National Rail</a>
      </section>
      <section className="cp-panel">
        <h2>Parks and leisure</h2>
        <p>{park}</p>
        <a className="inline-block mt-4 underline" href={parkUrl}>{parkLink}</a>
      </section>
    </div>
    <section className="cp-panel">
      <h2>Explore {area} on the map</h2>
      <PropertyMap address={{ area, city: 'Greater Manchester, UK' }} title={area} />
    </section>
    <AreaListings area={area} />
    <div className="cp-actions">
      <Link className="cp-btn cp-primary" to="/property-valuation-request">Request a valuation</Link>
      <Link className="cp-btn" to="/contact-us">Contact the agency</Link>
    </div>
  </CustomerPage>;
}
