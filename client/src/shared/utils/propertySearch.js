const homes = ['Detached','Semi-Detached','Terraced','Bungalow','Apartment','Studio'];
const commercial = ['Retail','Office','Industrial','Land'];

export function typesFor(purpose) {
  if (!purpose) return [...homes,...commercial];
  return purpose.toLowerCase().startsWith('commercial') ? commercial : homes;
}

export function searchPurpose(params, category) {
  const mode = params.get('mode');
  const type = category || mode || params.get('listingType');
  if (type === 'residential-sale') return 'Buy';
  if (type === 'residential-rent') return 'Rent';
  if (['Buy','Rent','Commercial','commercial-sale','commercial-rent'].includes(type)) return type;
  return params.get('propertyType') === 'commercial' ? 'Commercial' : '';
}

export function cleanSearch(params, category) {
  const next = new URLSearchParams(params);
  const purpose = searchPurpose(params,category);
  next.delete('mode');
  next.delete('listingType');
  if (category || purpose.startsWith('commercial-')) next.set('listingType',category || purpose);
  else if (purpose) next.set('mode',purpose);
  const type = next.get('propertyType')?.toLowerCase();
  if (!typesFor(purpose).some(t => t.toLowerCase() === type)) next.delete('propertyType');
  if (purpose.toLowerCase().startsWith('commercial')) next.delete('beds');
  if (next.has('keyword')) next.set('keyword', next.get('keyword').trim().replace(/\s+/g,' '));
  for (const [key,value] of params) if (!value.trim() && !next.get(key)) next.delete(key);
  return next;
}
