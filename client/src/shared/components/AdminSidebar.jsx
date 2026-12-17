import { local } from '../utils/browserStorage';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../shared/context/useAuth';

import AdminIcon from './AdminIcon';
import '../styles/AdminLayout.css';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ path: '/agency-admin-dashboard', label: 'Dashboard', icon: 'dashboard' },
      { path: '/reports-and-analytics', label: 'Reports & analytics', icon: 'analytics' },
    ],
  },
  {
    label: 'Properties',
    items: [
      { path: '/all-properties', label: 'All Properties', icon: 'home_work' },
      { path: '/add-new-property', label: 'Add New Property', icon: 'add_home' },
      { path: '/property-categories', label: 'Property Categories', icon: 'category' },
    ],
  },
  {
    label: 'People',
    items: [
      { path: '/customer-management', label: 'Customers', icon: 'group' },
      { path: '/landlord-management', label: 'Landlords', icon: 'key' },
      { path: '/tenant-management', label: 'Tenants', icon: 'badge' },
    ],
  },
  {
    label: 'Enquiries & Viewings',
    items: [
      { path: '/all-enquiries', label: 'All Enquiries', icon: 'mail' },
      { path: '/admin-viewing-requests', label: 'Viewing Requests', icon: 'calendar_today' },
      { path: '/viewing-calendar', label: 'Viewing Calendar', icon: 'calendar_month' },
    ],
  },
  {
    label: 'Valuations',
    items: [
      { path: '/valuation-requests-list', label: 'Valuation Requests', icon: 'request_quote' },
    ],
  },
  {
    label: 'Content',
    items: [
      { path: '/blog-management', label: 'Blog Management', icon: 'article' },
      { path: '/add-blog-article', label: 'Add Blog Article', icon: 'post_add' },
      { path: '/faqs-management', label: 'FAQs', icon: 'quiz' },
      { path: '/testimonials-management', label: 'Testimonials', icon: 'reviews' },
      { path: '/area-guides-management', label: 'Area Guides', icon: 'map' },
      { path: '/homepage-content-management', label: 'Website Content', icon: 'web' },
      { path: '/legal-pages-management', label: 'Legal Pages', icon: 'gavel' },
    ],
  },
  {
    label: 'System',
    items: [

      { path: '/admin-accounts', label: 'Administrators', icon: 'shield' },
      { path: '/team-management', label: 'Our Team', icon: 'groups' },
      { path: '/admin-settings', label: 'Settings', icon: 'settings' },
    ],
  },
];

function preference(key, fallback) {
  return local.getItem('irlam_admin_' + key) ?? fallback;
}

export function AdminTop({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = user.name.split(/\s+/).slice(0,2).map(word => word[0]).join('');
  const [dark,setDark] = useState(() => preference('theme','light') === 'dark');
  return <div className="agency-top" data-theme={dark ? 'dark' : 'light'}>
    <nav aria-label="Breadcrumb"><Link to="/agency-admin-dashboard">Workspace</Link>
      <span aria-hidden="true"> / </span><strong>{title}</strong>
    </nav>
    <button className="theme-switch" aria-label="Dark mode" aria-pressed={dark} onClick={()=>{
      local.setItem('irlam_admin_theme',dark ? 'light' : 'dark');
      setDark(!dark);
    }}><AdminIcon name={dark ? 'sun' : 'moon'} /></button>
    <button className="agency-profile" popoverTarget="account-menu" aria-label="Account menu">
      <b>{initials}</b><span>{user.name}<small>Administrator</small></span><AdminIcon name="down" />
    </button>
    <div popover="auto" id="account-menu">
      <Link to="/admin-settings"><AdminIcon name="settings" />Account settings</Link>
      <button onClick={()=>{logout();navigate('/login',{replace:true});}}><AdminIcon name="logout" />Logout</button>
    </div>
  </div>;
}

export default function AdminSidebar() {
  const [compact,setCompact] = useState(() => preference('compact','false') === 'true');
  const [open,setOpen] = useState(false);
  const [search,setSearch] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dialog = useRef(null);
  const navRef = useRef(null);
  const groups = NAV_GROUPS.map(group => ({
    ...group, items:group.items.filter(item => item.label.toLowerCase().includes(search.trim().toLowerCase())),
  })).filter(group => group.items.length);

  useEffect(() => {
    navRef.current?.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  },[location.pathname]);

  function close() {
    dialog.current?.close();
    setOpen(false);
  }

  function panel(mobile) {
    return <>
      <div className="irlam-brand">
        <Link to="/agency-admin-dashboard" onClick={close}>
          <svg width="38" height="42" viewBox="0 0 38 42" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M2 37V16L19 3l17 13v21H26V19l-7-6-7 6v18zM19 13v24" />
          </svg>
          <span>Irlam<small>Local Property</small></span>
        </Link>
        {mobile && <button aria-label="Close admin menu" onClick={close}><AdminIcon name="close" /></button>}
      </div>
      <label className="rail-find"><AdminIcon name="search" size={16} />
        <input type="search" aria-label="Find admin page" placeholder="Find a page" value={search}
          onChange={e=>setSearch(e.target.value)}
          onKeyDown={e=>{if(e.key==='Enter' && groups.length){navigate(groups[0].items[0].path);setSearch('');close();}}} />
      </label>
      <nav ref={mobile ? undefined : navRef} aria-label="Admin navigation">
        {!groups.length && <p>No pages found</p>}
        {groups.map(group => <div key={group.label}>
          <h2>{group.label}</h2>
          {group.items.map(item => <NavLink title={item.label} aria-label={item.label} key={item.path} to={item.path} onClick={()=>{setSearch('');close();}}>
            <AdminIcon name={item.icon} /><span>{item.label}</span>
          </NavLink>)}
        </div>)}
      </nav>
      <div className="rail-foot">
        <Link title="View website" to="/"><AdminIcon name="external" />View website</Link>
        <button title="Logout" onClick={()=>{logout();navigate('/login',{replace:true});}}><AdminIcon name="logout" />Logout</button>
      </div>
    </>;
  }

  return <>
    <aside className="admin-sidebar rail" data-compact={compact}>
      {panel(false)}
      <button className="rail-size" aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'}
        onClick={()=>{local.setItem('irlam_admin_compact',String(!compact));setCompact(!compact);setSearch('');}}>
        <AdminIcon name="arrow" size={15} />
      </button>
    </aside>
    <button className="rail-toggle" aria-label="Menu" aria-expanded={open}
      onClick={()=>{setOpen(true);dialog.current.showModal();}}><AdminIcon name="menu" /></button>
    <dialog ref={dialog} className="rail-dialog" aria-label="Admin menu" onClose={()=>setOpen(false)}
      onClick={e=>{if(e.target===dialog.current)close();}}>
      {open && <div className="rail">{panel(true)}</div>}
    </dialog>
  </>;
}
