import { local, session } from '../utils/browserStorage';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../shared/context/useAuth';
import '../../shared/styles/CustomerLayout.css';

import Icon from './AdminIcon';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { path: '/', label: 'Home', icon: 'home' },
      { path: '/customer-dashboard', label: 'Dashboard', icon: 'dashboard' },
    ],
  },
  {
    label: 'My Account',
    items: [
      { path: '/my-saved-properties', label: 'Saved properties', icon: 'favorite' },
      { path: '/customer-profile', label: 'My profile', icon: 'person' },
      { path: '/account-settings', label: 'Account Settings', icon: 'settings' },
    ],
  },
  {
    label: 'Properties',
    items: [
      { path: '/residential-properties-for-sale', label: 'Residential For Sale', icon: 'home_work' },
      { path: '/residential-properties-to-rent', label: 'Residential To Rent', icon: 'key' },
      { path: '/commercial-properties-for-sale', label: 'Commercial For Sale', icon: 'store' },
      { path: '/commercial-properties-to-rent', label: 'Commercial To Rent', icon: 'apartment' },
      { path: '/advanced-property-search', label: 'Advanced Search', icon: 'search' },
      { path: '/property-details', label: 'Property Details', icon: 'real_estate_agent' },
      { path: '/property-image-gallery', label: 'Image Gallery', icon: 'photo_library' },
      { path: '/property-map-view', label: 'Map View', icon: 'map' },
      { path: '/compare-properties', label: 'Compare Properties', icon: 'compare' },
    ],
  },
  {
    label: 'Viewings & Enquiries',
    items: [
      { path: '/book-a-viewing', label: 'Book a Viewing', icon: 'calendar_today' },
      { path: '/viewing-request-tracking', label: 'My viewings', icon: 'route' },
      { path: '/my-valuations', label: 'My Valuations', icon: 'request_quote' },
      { path: '/enquiry-history', label: 'Enquiry History', icon: 'history' },
    ],
  },
  {
    label: 'Services',
    items: [
      { path: '/buyer-services', label: 'Buyer Services', icon: 'shopping_bag' },
      { path: '/seller-services', label: 'Seller Services', icon: 'sell' },
      { path: '/landlord-services', label: 'Landlord Services', icon: 'key' },
      { path: '/tenant-services', label: 'Tenant Services', icon: 'badge' },
      { path: '/sell-your-property', label: 'Sell Your Property', icon: 'real_estate_agent' },
      { path: '/let-your-property', label: 'Let Your Property', icon: 'home' },
      { path: '/property-valuation-request', label: 'Request a Valuation', icon: 'request_quote' },
      { path: '/mortgage-financial-services-enquiry', label: 'Mortgage Enquiry', icon: 'savings' },
    ],
  },
  {
    label: 'Explore',
    items: [
      { path: '/about-us', label: 'About Us', icon: 'home_work' },
      { path: '/our-team', label: 'Our team', icon: 'group' },
      { path: '/local-area-information', label: 'Local Area Information', icon: 'map' },
      { path: '/area-guides', label: 'Area guides', icon: 'map' },
      { path: '/irlam-area-guide', label: 'Irlam Area Guide', icon: 'map' },
      { path: '/cadishead-area-guide', label: 'Cadishead Area Guide', icon: 'park' },
      { path: '/nearby-locations', label: 'Nearby Locations', icon: 'near_me' },
      { path: '/blog-articles', label: 'Blog Articles', icon: 'article' },
      { path: '/frequently-asked-questions', label: 'FAQs', icon: 'quiz' },
      { path: '/customer-testimonials', label: 'Customer Testimonials', icon: 'reviews' },
      { path: '/contact-us', label: 'Contact Us', icon: 'contact_mail' },
    ],
  },
  {
    label: 'Legal',
    items: [
      { path: '/cookie-consent-management', label: 'Cookie preferences', icon: 'settings' },
      { path: '/privacy-policy', label: 'Privacy Policy', icon: 'privacy_tip' },
      { path: '/terms-conditions', label: 'Terms & Conditions', icon: 'gavel' },
    ],
  },
];


const icons = {home:'home_work',real_estate_agent:'home_work',apartment:'store',photo_library:'image',
  route:'calendar_month',history:'mail',shopping_bag:'store',sell:'home_work',savings:'request_quote',
  park:'map',near_me:'location_on',contact_mail:'mail',privacy_tip:'article'};
const groups = [0,1,3,2,4,5,6].map(i=>NAV_GROUPS[i]);

export default function CustomerSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [compact,setCompact] = useState(()=>local.getItem('irlam_customer_compact')==='true');
  const [query,setQuery] = useState('');
  const drawer = useRef(null);
  const nav = useRef(null);
  const visible = groups.map(group=>({...group,items:group.items.filter(item=>
    (item.label+' '+group.label).toLowerCase().includes(query.trim().toLowerCase()))})).filter(g=>g.items.length);
  useEffect(()=>{
    const el = nav.current;
    const key = 'irlam_sidebar_scroll:'+pathname;
    const saved = session.getItem(key);
    if(saved) el.scrollTop=Number(saved);
    else el.querySelector('.current')?.scrollIntoView({block:'nearest'});
    return ()=>session.setItem(key,String(el.scrollTop));
  },[pathname]);
  function close() { drawer.current?.close(); setQuery(''); }
  function panel(mobile) {
    const small = !mobile && compact;
    return <>
      <div className="co-brand">
        <Link to="/" aria-label="Irlam home" onClick={close}>
          <svg width="36" height="40" viewBox="0 0 38 42" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M2 37V16L19 3l17 13v21H26V19l-7-6-7 6v18zM19 13v24"/>
          </svg>
          {!small && <span>Irlam<small>Local Property</small></span>}
        </Link>
        {mobile && <button aria-label="Close customer menu" onClick={close}><Icon name="close"/></button>}
      </div>
      {!small && <label className="co-find"><Icon name="search"/>
        <input type="search" placeholder="Find a page" aria-label="Find a page" value={query}
          onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{
            if(e.key==='Enter' && visible.length){navigate(visible[0].items[0].path);close();}
          }}/>
      </label>}
      <nav aria-label="Customer navigation" ref={mobile ? null : nav}>
        {!visible.length && <p role="status">No pages found</p>}
        {visible.map(group=><div key={group.label}>
          {!small && <h2>{group.label}</h2>}
          {group.items.map(({path,label,icon})=><NavLink key={path} to={path} title={label} aria-label={label}
            className={({isActive})=>isActive || (pathname==='/enquiry-details' && path==='/enquiry-history') ||
              (pathname==='/viewing-request-details' && path==='/viewing-request-tracking') ? 'current' : ''}
            onClick={close}><Icon name={icons[icon] || icon}/>{!small && label}</NavLink>)}
        </div>)}
      </nav>
      <div className="co-foot">{user ? <button aria-label="Logout" title="Logout" onClick={()=>{
        close();logout();navigate('/login',{replace:true});
      }}><Icon name="logout"/>{!small && 'Logout'}</button> :
        <Link to="/login" title="Sign in" onClick={close}><Icon name="person"/>{!small && 'Sign in'}</Link>}</div>
    </>;
  }
  return <>
    <aside className="co-side" data-small={compact}>
      {panel(false)}
      <button className="co-collapse" aria-label={compact?'Expand sidebar':'Collapse sidebar'} onClick={()=>{
        setQuery('');setCompact(!compact);local.setItem('irlam_customer_compact',String(!compact));
      }}><Icon name="arrow" size={15}/></button>
    </aside>
    <button className="co-open" aria-label="Open customer menu" onClick={()=>drawer.current.showModal()}><Icon name="menu"/></button>
    <dialog ref={drawer} className="co-drawer" aria-label="Customer menu" onClose={()=>setQuery('')}
      onClick={e=>{if(e.target===drawer.current)close();}}>
      <div className="co-side">{panel(true)}</div>
    </dialog>
  </>;
}
