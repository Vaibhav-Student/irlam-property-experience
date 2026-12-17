const dms = /(\d{1,3})\s*°\s*(\d{1,2})\s*['′’]\s*(\d{1,2}(?:\.\d+)?)\s*["″”]\s*/;
const dmsPair = new RegExp('^' + dms.source + '([NS])\\s*,?\\s*' + dms.source + '([EW])$', 'i');

function decimalDegrees(degrees, minutes, seconds, direction) {
  if (Number(minutes) >= 60 || Number(seconds) >= 60) return NaN;
  const magnitude = Number(degrees) + Number(minutes) / 60 + Number(seconds) / 3600;
  return /[SW]/i.test(direction) ? -magnitude : magnitude;
}

// Google Maps displays latitude first. MongoDB stores longitude first.
export function parsePin(input) {
  if (!input.trim()) return null;
  const match = input.trim().match(dmsPair);
  const parts = match
    ? [decimalDegrees(...match.slice(1,5)), decimalDegrees(...match.slice(5,9))]
    : input.split(',').map(value => value.trim());
  const [lat,lng] = parts.map(Number);
  if (parts.length !== 2 || parts.includes('') || !Number.isFinite(lat) || !Number.isFinite(lng) ||
      Math.abs(lat) > 90 || Math.abs(lng) > 180) return undefined;
  return {type:'Point',coordinates:[lng,lat]};
}

export function pinText(location, address) {
  const coords = location?.coordinates;
  if (!Array.isArray(coords) || coords.length !== 2 || !coords.every(Number.isFinite)) return '';
  const [lng,lat] = coords;
  if (Math.abs(lat)>90 || Math.abs(lng)>180) return '';
  // Ignore only the old, incorrect automatic defaults for Ahmedabad.
  const legacy = {Bodakdev:'-2.441,53.443',Satellite:'-2.408,53.439',Chandkheda:'-2.47,53.45',
    Thaltej:'-2.48,53.435',Hebatpur:'-2.42,53.42'};
  if (address?.city === 'Ahmedabad' && legacy[address.area] === coords.join(',')) return '';
  return [lat,lng].join(', ');
}

export function addressText(address) {
  return [address?.street,address?.area,address?.city,address?.postcode].filter(Boolean).join(', ');
}
