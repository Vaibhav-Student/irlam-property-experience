import useResource from '../../shared/services/useResource';
import { useEffect, useState } from 'react';
import PropertyMap from '../../shared/components/PropertyMap';
import { parsePin } from '../../shared/utils/propertyLocation';

export default function PropertyLocation({form,set,fieldError,prefix}) {
  const { data:areas } = useResource('/properties/areas');
  const suggestions = new Set(['Irlam','Cadishead','Rixton','Culcheth','Flixton','Urmston',
    'Bodakdev','Satellite','Chandkheda','Thaltej','Hebatpur',...(areas || [])]);
  const {street,area,city,postcode,mapQuery} = form;
  const [preview,setPreview] = useState(null);
  useEffect(() => {
    const timer = setTimeout(() => setPreview({address:{street,area,city,postcode},location:parsePin(mapQuery)}),600);
    return () => clearTimeout(timer);
  },[street,area,city,postcode,mapQuery]);
  return <>
    <div className="addprop-grid addprop-grid--2">
      <div className="addprop-field">
        <label className="addprop-field__label" htmlFor={prefix+'-area'}>Area</label>
        <input id={prefix+'-area'} className="addprop-input" list="property-areas" value={area} onChange={set('area')} />
        <datalist id="property-areas">{[...suggestions].map(a=><option key={a} value={a}/>)}</datalist>
        {fieldError('area')}
      </div>
      <div className="addprop-field">
        <label className="addprop-field__label" htmlFor={prefix+'-city'}>City</label>
        <input id={prefix+'-city'} className="addprop-input" value={city} onChange={set('city')} />
        {fieldError('city')}
      </div>
    </div>
    <div className="addprop-field">
      <label className="addprop-field__label" htmlFor={prefix+'-map-query'}>Google Maps pin (latitude, longitude)</label>
      <input id={prefix+'-map-query'} className="addprop-input" placeholder="e.g. 23.03, 72.54" value={mapQuery} onChange={set('mapQuery')} />
      <span className="addprop-field__hint">Paste decimal coordinates or degrees, minutes and seconds, e.g. 21°15′03.5″N 72°56′45.2″E. Leave blank to search by address. Clear the pin if the address changes.</span>
      {fieldError('mapQuery')}
    </div>
    {preview && preview.location !== undefined && (preview.location || preview.address.street) &&
      <PropertyMap {...preview} title="property preview" />}
  </>;
}
