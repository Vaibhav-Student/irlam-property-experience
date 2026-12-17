import { parsePin, pinText } from '../src/shared/utils/propertyLocation.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { whatsappLink } from '../src/shared/utils/whatsapp.js';

test('WhatsApp destinations require a formatted number and encode the message', () => {
  for (const phone of [null, '', '00', '1234', 'not a number', '0123456789']) {
    assert.equal(whatsappLink(phone), null);
  }
  assert.equal(whatsappLink('+44 (7700) 900-123', 'A & B'), 'https://wa.me/447700900123?text=A%20%26%20B');
});

test('Office and property maps respect consent and configured contact details', async t => {
  const vite = await createServer({
    server:{ middlewareMode:true, hmr:false }, optimizeDeps:{ noDiscovery:true },
    plugins:[{name:'test-resources', enforce:'pre', load(file) {
      if (file.endsWith('/useResource.js')) return 'export default path => globalThis.fixture(path)';
    }}],
  });
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(async () => {
    await vite.close();
    delete globalThis.fixture;
    if (original) Object.defineProperty(globalThis,'localStorage',original);
    else delete globalThis.localStorage;
  });
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>null}});
  const { ConsentContext } = await vite.ssrLoadModule('/src/shared/context/useConsent.js');
  const { AuthContext } = await vite.ssrLoadModule('/src/shared/context/useAuth.js');
  const { default:Contact } = await vite.ssrLoadModule('/src/features/bookings/ContactUs.jsx');
  const { default:Detail } = await vite.ssrLoadModule('/src/features/properties/PropertyDetails.jsx');
  const { default:Home } = await vite.ssrLoadModule('/src/features/content/HomePage.jsx');
  const {default:SlotFields} = await vite.ssrLoadModule('/src/features/bookings/ViewingSlotFields.jsx');
  const existing = {preferredDate:'2035-02-01',preferredTimeSlot:'10:00'};
  globalThis.fixture = path => {
    assert.equal(path,'/viewings/availability?property=abc&date=2035-02-01');
    return {data:{slots:['11:00','14:30'],closed:false}};
  };
  const fields = renderToStaticMarkup(h(SlotFields,{property:'abc',existing}));
  assert.ok(fields.includes('10:00 (current)'));
  assert.match(fields,/14:30/);
  assert.doesNotMatch(fields,/11:30/);
  const settings = { branchAddress:'Test Street', phone:'+447700900123' };
  const listing = { _id:'abc', title:'House & garden', agent:{name:'Test Agent'}, address:{area:'Test Area'}, features:[] };
  globalThis.fixture = path => ({data:path==='/content/settings'? settings : listing});
  function render(Page, functional) {
    return renderToStaticMarkup(h(MemoryRouter,{initialEntries:['/property/abc']},
      h(AuthContext.Provider,{value:{user:null}},h(ConsentContext.Provider,{value:{choices:{functional}}},
        h(Routes,null,h(Route,{path:'/property/:id',element:h(Page)}))))));
  }
  for (const page of [Contact, Detail]) {
    delete settings.whatsappNumber;
    const denied = render(page,false);
    assert.doesNotMatch(denied, /<iframe|wa\.me/);
    assert.match(denied, /Get directions/);
    settings.whatsappNumber = '+447700900123';
    const enabled = render(page,true);
    assert.match(enabled, /<iframe/);
    assert.match(enabled, /wa\.me\/447700900123/);
    assert.match(enabled, page===Contact ? /q=Test%20Street/ : /House%20%26%20garden/);
  }
  const {default:History} = await vite.ssrLoadModule('/src/features/customer/RequestHistory.jsx');
  await t.test('request history displays agency updates without internal notes', () => {
    const rows = {
      '/valuations/my': {assignedAgent:'Test agent',estimatedMonthlyRent:25000,status:'Completed'},
      '/enquiries/my': {adminReply:'Please select a time',status:'Replied'},
      '/viewings/my': {preferredTimeSlot:'14:00',status:'Confirmed',adminNotes:'Internal only'},
    };
    globalThis.fixture = path => ({data:rows[path] ? [{_id:'test',...rows[path]}] : settings});
    const history = type => render(() => h(History,{type}),false);
    const valuation = history('valuations');
    assert.match(valuation,/Test agent/);
    assert.match(valuation,/25000/);
    assert.match(history('enquiries'),/Please select a time/);
    const viewing = history('viewings');
    assert.match(viewing,/Confirmed/);
    assert.match(viewing,/14:00 IST/);
    assert.doesNotMatch(viewing,/Internal only/);
  });
  await t.test('local guide previews use exact areas and separate alternative locations', async () => {
    const {default:AreaListings} = await vite.ssrLoadModule('/src/shared/components/AreaListings.jsx');
    globalThis.fixture = path => ({data:{
      '/properties?area=Irlam&exactArea=1&limit=3':[],
      '/properties?area=South%20Bopal&exactArea=1&limit=3':[listing],
      '/properties/areas':['South Bopal'],
    }[path]});
    const preview = area => render(()=>h(AreaListings,{area}),false);
    const empty = preview('Irlam');
    assert.match(empty,/No properties are currently listed in Irlam/);
    assert.match(empty,/South%20Bopal&amp;exactArea=1/);
    assert.doesNotMatch(empty,/property\/abc/);
    const populated = preview('South Bopal');
    assert.ok(populated.includes('/property/abc'));
    assert.doesNotMatch(populated,/No properties are currently listed/);
  });
  globalThis.fixture = () => ({error:'offline'});
  const offline = render(Home,false);
  assert.match(offline,/Listing totals are unavailable/);
  for (const name of ['articles','area guides','testimonials','featured properties']) assert.ok(offline.includes('Unable to load '+name));
});
test('Google Maps DMS pins round trip through the property editor', () => {
  const pin = parsePin(`21\u00b015'03.5"N 72\u00b056'45.2"E`);
  const [lng,lat] = pin.coordinates;
  assert.equal(lat.toFixed(7),'21.2509722');
  assert.equal(lng.toFixed(7),'72.9458889');
  assert.deepEqual(parsePin(pinText(pin)),pin);
  assert.deepEqual(parsePin('0\u00b00\u20320\u2033s, 5\u00b030\u20320\u2033w').coordinates,[-5.5,-0]);
  assert.equal(parsePin(' '),null);
  for (const value of ['91, 1','1, 181',', 1', '1\u00b060\u20320\u2033N 1\u00b00\u20320\u2033E','90\u00b00\u20321\u2033N 0\u00b00\u20320\u2033E']) {
    assert.equal(parsePin(value),undefined);
  }
});
