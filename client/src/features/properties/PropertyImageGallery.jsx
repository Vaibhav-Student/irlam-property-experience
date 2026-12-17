import { useState } from 'react';
import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import { propertyImage } from '../../shared/utils/propertyImages';
import ListingSelection from './PropertyPicker';

function Gallery({ row }) {
  const [index,setIndex] = useState(0);
  const images = row.images || [];
  const next = delta => setIndex(i => (i+delta+images.length)%images.length);
  return <section className="cp-panel">
    <h2><Link to={'/property/'+row._id}>{row.title}</Link></h2>
    {!images.length ? <p>No photos uploaded.</p> : <>
      <a href={propertyImage({images:[images[index]]})} target="_blank" rel="noreferrer">
        <img className="w-full object-contain max-h-[60vh] bg-slate-100" src={propertyImage({images:[images[index]]})} alt={row.title+' photo '+(index+1)} />
      </a>
      <div className="cp-actions"><button disabled={images.length<2} onClick={()=>next(-1)}>Previous</button>
        <span aria-live="polite">{index+1} of {images.length}</span>
        <button disabled={images.length<2} onClick={()=>next(1)}>Next</button></div>
      <div className="flex gap-3 overflow-auto">{images.map((image,i)=>
        <button key={image+i} aria-pressed={index===i} onClick={()=>setIndex(i)}>
          <img className="object-cover w-24 h-16" src={propertyImage({images:[image]})} alt={'Photo '+(i+1)} />
        </button>)}</div>
    </>}
  </section>;
}

export default function PropertyImageGallery() {
  return <CustomerPage title="Image gallery"><ListingSelection>{row => <Gallery row={row} />}</ListingSelection></CustomerPage>;
}
