import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';

const options = { listings:'New property alerts',priceChanges:'Price reductions',viewings:'Viewing reminders',newsletter:'Local market newsletter' };

export default function AccountSettings() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState(null);
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    try {
      if (form.has('currentPassword')) {
        const { currentPassword,newPassword,confirmPassword } = Object.fromEntries(form);
        if (newPassword !== confirmPassword) return setNotice({role:'alert',text:'New passwords must match.'});
        if (newPassword === currentPassword) return setNotice({role:'alert',text:'Choose a different password.'});
        await api.put('/users/change-password',{currentPassword,newPassword});
        window.alert('Password updated. Please sign in again.');
        logout();
        navigate('/login',{replace:true});
      } else {
        const preferences = Object.fromEntries(Object.keys(options).map(key => [key,form.has(key)]));
        await api.put('/users/profile',{preferences});
        setUser(current => ({...current,preferences}));
        setNotice({role:'status',text:'Preferences saved.'});
      }
    } catch(err) {
      setNotice({role:'alert',text:apiErrorMessage(err,'Your changes could not be saved.')});
    } finally { setBusy(false); }
  }
  return <CustomerPage title="Account settings" description={user.email} actions={<Link to="/customer-profile">Edit profile</Link>}>

    <form className="cp-panel customer-form" onSubmit={submit}>
      <h2>Change password</h2>
      <p className="co-note">Use at least 8 characters for your new password.</p>
      <div className="cp-grid">
        <label>Current password<input type="password" name="currentPassword" autoComplete="current-password" required /></label>
        <label>New password<input type="password" name="newPassword" autoComplete="new-password" minLength={8} required /></label>
        <label>Confirm password<input type="password" name="confirmPassword" autoComplete="new-password" minLength={8} required /></label>
      </div>
      <button disabled={busy} className="cp-primary">Update password</button>
    </form>
    {notice && <p role={notice.role}>{notice.text}</p>}
    <form className="cp-panel customer-form" onSubmit={submit}>
      <h2>Notification preferences</h2>
      <p>Choose the updates you want to receive when agency notifications are available.</p>
      {Object.entries(options).map(([key,label]) => <label className="cp-check" key={key}>
        <input type="checkbox" name={key} defaultChecked={user.preferences?.[key]} />{label}
      </label>)}
      <button disabled={busy} className="cp-primary">Save preferences</button>
    </form>
  </CustomerPage>;
}
