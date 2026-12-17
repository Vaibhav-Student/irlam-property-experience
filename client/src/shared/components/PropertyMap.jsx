import { Link } from 'react-router-dom';
import { useConsent } from '../context/useConsent';
import { addressText, pinText } from '../utils/propertyLocation';

export default function PropertyMap({address,location,title}) {
  const { choices } = useConsent();
  const pin = pinText(location,address);
  const label = addressText(address);
  if (!pin && !label) return <p>Location unavailable.</p>;
  const query = encodeURIComponent(pin || label);
  const embedUrl = 'https://maps.google.com/maps?q=' + query + '&output=embed';
  return <div className="my-4">
    <p>{pin ? 'Map pin: ' + pin : 'Address search: Approximate location'}</p>
    {choices?.functional ? <iframe className="my-3 rounded w-full h-[40vh]" title={'Location of ' + title}
      loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
      src={embedUrl} allowFullScreen /> : <p className="my-3">Enable functional cookies in <Link className="underline" to="/cookie-consent-management">Cookie Settings</Link> to see the embedded map.</p>}
    <div className="flex flex-wrap gap-4 font-semibold underline">
      <a href={'https://www.google.com/maps/search/?api=1&query='+query} target="_blank" rel="noreferrer">Open in Google Maps</a>
      <a href={'https://www.google.com/maps/dir/?api=1&destination='+query} target="_blank" rel="noreferrer">Get directions</a>
    </div>
  </div>;
}
