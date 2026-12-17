import AreaListings from '../../shared/components/AreaListings';
import ListingAreas from '../../shared/components/ListingAreas';
import { Link, useSearchParams } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import useResource from '../../shared/services/useResource';
import { propertyImage } from '../../shared/utils/propertyImages';

export default function PublishedContent({ type, title, area, legal, fallback }) {
  const [params] = useSearchParams();
  const slug = params.get('slug');
  const { data, error, reload } = useResource('/content/' + (legal ? 'settings' : type));
  if (legal && data && !data[legal]) return fallback;
  const rows = legal ? [] : (data || []).filter(row => slug ? row.slug === slug :
    !area || (row.category + ' ' + row.title).toLowerCase().includes(area));
  return <CustomerPage showFooter title={title}>
    {type === 'area-guide' && !slug && <ListingAreas />}
    {error ? <p role="alert">{error} <button onClick={reload}>Retry</button></p> : !data ? <p>Loading…</p>
      : legal ? <article className="cp-panel whitespace-pre-wrap">{data[legal]}</article>
      : !rows.length ? <p>No published entries.</p> : rows.map(row => {
        const listing = type === 'blog' && !slug;
        return <article key={row._id} className="cp-panel">
          {row.coverImage && <img className="max-h-80 rounded mb-4" src={propertyImage({ images:[row.coverImage] })} alt={row.title} />}
          <h2 className="text-xl font-bold mb-2">{row.title}</h2>
          <small>{row.category} {row.authorOrRole} {row.rating && row.rating + ' / 5'}</small>
          <p className="whitespace-pre-wrap my-4">{listing ? row.summary || row.body?.slice(0,200) : row.body || row.summary}</p>
          {row.highlights?.map(item => <p key={item}>{item}</p>)}
          {type === 'area-guide' && !slug && row.slug &&
            <Link className="underline" to={'/area-guides?slug=' + encodeURIComponent(row.slug)}>View guide and local properties</Link>}
          {listing && <Link className="underline" to={'/blog-article-details?slug=' + encodeURIComponent(row.slug)}>Read article</Link>}
        </article>;
      })}
    {type === 'area-guide' && slug && rows[0]?.category?.trim() && <AreaListings area={rows[0].category.trim()} />}
  </CustomerPage>;
}
