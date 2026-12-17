import { useUnsavedChanges } from './adminData';
import { useState } from 'react';
import AdminPage, { RequestState } from './AdminPage';
import { useAdminData } from './adminData';
import { label } from './resources';
import api, { apiErrorMessage } from '../../shared/services/api';
import { useAuth } from '../../shared/context/useAuth';

const sections = {
  agency: ['Agency settings','agencyName','email','phone','whatsappNumber','branchAddress','openingHours','facebook','instagram','linkedin','twitter','cookieBannerText'],
  home: ['Website content','homeTitle','homeIntro','homeAction','phone','aboutIntro','aboutMission','aboutVision'],
  legal: ['Legal pages','privacyPolicy','termsConditions'],
  categories: ['Property categories','categories'],
  profile: ['Admin profile','name','phone'],
  password: ['Change password','currentPassword','newPassword'],
};
const social = ['facebook','instagram','linkedin','twitter'];
const longFields = ['aboutIntro','aboutMission','aboutVision','privacyPolicy','termsConditions','homeIntro','cookieBannerText','categories'];

function SettingsForm({ section, record }) {
  const { markDirty, markSaved } = useUnsavedChanges();
  const [title,...keys] = sections[section];
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState(null);
  const { user, setUser, logout } = useAuth();
  async function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    if (section === 'agency') {
      body.socialLinks = {};
      for (const key of social) {
        body.socialLinks[key] = body[key].trim();
        delete body[key];
      }
    }
    if (section === 'categories') body.categories = body.categories.split('\n').map(v => v.trim()).filter(Boolean);
    if (['legal','home','categories'].includes(section) && !window.confirm('Publish these changes?')) return;
    setBusy(true);
    try {
      const endpoint = section === 'password' ? '/users/change-password' : section === 'profile' ? '/users/profile' : '/admin/settings';
      await api.put(endpoint, body);
      markSaved();
      if (section === 'profile') setUser({ ...user, ...body });
      if (section === 'password') {
        window.alert('Password changed. Please sign in again.');
        logout();
        return;
      }
      setNotice({ role: 'status', text: 'Changes saved.' });
    } catch (err) {
      setNotice({ role: 'alert', text: apiErrorMessage(err, 'Unable to save changes.') });
    } finally { setBusy(false); }
  }
  return <section><h2>{title}</h2><form onChangeCapture={markDirty} onSubmit={save}>
    <div className="fields">{keys.map(key => {
      const value = key === 'categories' ? record.categories?.join('\n') : social.includes(key) ? record.socialLinks?.[key] : record[key];
      return <label key={key} className={longFields.includes(key) ? 'wide' : ''}>
        {{aboutIntro:'About Us introduction',aboutMission:'Our mission',aboutVision:'Our vision'}[key] || label(key)}{key === 'categories' && ' (one per line)'}
        {longFields.includes(key) ? <textarea name={key} rows={section === 'legal' ? 14 : 5} defaultValue={value} /> :
          <input name={key} defaultValue={value} required={['agencyName','name'].includes(key) || section === 'password'}
            type={section === 'password' ? 'password' : key === 'email' ? 'email' : social.includes(key) ? 'url' : 'text'}
            minLength={key === 'newPassword' ? 8 : undefined} />}
      </label>;
    })}</div>
    <button className="primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
    {notice && <p role={notice.role}>{notice.text}</p>}
  </form></section>;
}

export default function SiteSettings({ section }) {
  const request = useAdminData('settings');
  const { user } = useAuth();
  return <AdminPage title={sections[section][0]} description={section === 'agency' ? 'Manage agency information, your profile and sign-in details.' : 'Review your changes before publishing them to the website.'}>
    <RequestState request={request}>{record => <SettingsForm section={section} record={record} />}</RequestState>
    {section === 'agency' && <>
      <SettingsForm section="profile" record={user} />
      <SettingsForm section="password" record={{}} />
    </>}
  </AdminPage>;
}
