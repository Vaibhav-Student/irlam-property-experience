import { local } from '../utils/browserStorage';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from './Footer';
import CustomerSidebar from './CustomerSidebar';
import Icon from './AdminIcon';
import { useAuth } from '../context/useAuth';
import { propertyImage } from '../utils/propertyImages';
import '../styles/CustomerLayout.css';
import '../styles/CustomerPage.css';

export default function CustomerPage({ title, children, actions, description, dashboard=false, showFooter=false }) {
  const {user,logout} = useAuth();
  const navigate = useNavigate();
  const [dark,setDark] = useState(()=>local.getItem('irlam_customer_theme')==='dark');
  const admin = user?.role === 'admin';
  const initials = user?.name?.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('');
  return <div className="customer-root flex co-workspace" data-theme={dark?'dark':'light'}>
    <CustomerSidebar />
    <main className="customer-main flex-1">
      <div className="co-bar">
        <nav aria-label="Breadcrumb">
          <Link to={admin?'/agency-admin-dashboard':user?'/customer-dashboard':'/'}>{admin?'Admin':user?'My account':'Irlam'}</Link>
          <span> / </span><strong>{dashboard?'Dashboard':title}</strong>
        </nav>
        <button aria-pressed={dark} aria-label="Dark mode" onClick={()=>{
          local.setItem('irlam_customer_theme',dark?'light':'dark');setDark(!dark);
        }}><Icon name={dark?'sun':'moon'}/></button>
        {user ? <>
          <button className="co-account" popoverTarget="customer-account" aria-label="Account menu">
            {user.avatar ? <img alt="" src={propertyImage({images:[user.avatar]})}/> : <b>{initials}</b>}
            <span>{user.name}<small>{user.role}</small></span><Icon name="down"/>
          </button>
          <div id="customer-account" popover="auto">
            {admin && <Link to="/agency-admin-dashboard"><Icon name="dashboard"/>Admin dashboard</Link>}
            <Link to="/customer-profile"><Icon name="person"/>My profile</Link>
            <Link to="/account-settings"><Icon name="settings"/>Account settings</Link>
            <button onClick={()=>{logout();navigate('/login',{replace:true});}}><Icon name="logout"/>Sign out</button>
          </div>
        </> : <Link to="/login" className="cp-btn">Sign in</Link>}
      </div>
      <div className="customer-page cp-wrap">
        <header className="cp-actions">
          <div><h1 className={dashboard?'dashboard-title':undefined}>{title}</h1>
            {description && <p className="co-note">{description}</p>}</div>
          {actions}
        </header>
        {children}
      </div>
      {showFooter && <Footer />}
    </main>
  </div>;
}

export function LoadState({ request, children }) {
  if (request.error) return <p role="alert">{request.error} <button onClick={request.reload}>Retry</button></p>;
  if (!request.data) return <p className="co-loading" role="status">Loading…</p>;
  return children(request.data);
}
