import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import { propertyImage } from '../../shared/utils/propertyImages';

export default function CustomerProfile() {
  const { user, setUser } = useAuth();
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [preview,setPreview] = useState('');
  useEffect(()=>()=>{if(preview) URL.revokeObjectURL(preview);},[preview]);
  async function update(payload) {
    setBusy(true);
    setNotice(null);
    try {
      const { data } = await api.put('/users/profile',payload);
      setPreview('');
      setUser(current => ({ ...current, ...data.user }));
      setNotice({ role:'status',text:'Profile updated.' });
    } catch (err) {
      setNotice({ role:'alert',text:apiErrorMessage(err,'Unable to update your profile.') });
    } finally { setBusy(false); }
  }
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get('avatar')?.size) form.delete('avatar');
    return update(form);
  }
  return <CustomerPage title="My profile" description="Keep your contact details and address up to date." actions={<Link to="/account-settings">Account settings</Link>}>
    <section className="cp-panel">
      <div className="cp-actions co-identity">
        {!preview && !user.avatar && <b>{user.name?.[0]}</b>}
        {(preview || user.avatar) && <img className="rounded-full object-cover w-20 h-20" src={preview || propertyImage({images:[user.avatar]})} alt="Profile" />}
        <div><h2>{user.name}</h2><p>{user.email}</p></div>
        <span className="cp-tag">{user.isVerified ? 'Verified' : 'Unverified'} · {user.role}</span>
        {user.avatar && <button disabled={busy} onClick={() => window.confirm('Remove this profile picture?') && update({removeAvatar:true})}>Remove picture</button>}
      </div>
      <form className="customer-form" onSubmit={submit} key={JSON.stringify([user.name,user.phone,user.address,user.avatar])}>
        <div className="cp-grid">
          <label>Full name *<input required maxLength={100} name="name" defaultValue={user.name} /></label>
          <label>Phone number<input type="tel" name="phone" defaultValue={user.phone} /></label>
          <label>Profile picture<input name="avatar" type="file" onChange={e=>{
            const file = e.target.files[0];
            setPreview(file ? URL.createObjectURL(file) : '');
          }} accept="image/jpeg,image/png,image/webp,image/gif,image/avif" /></label>
        </div>
        <h2>Address</h2>
        <div className="cp-grid">{['street','area','city','postcode'].map(key =>
          <label key={key}>{key[0].toUpperCase()+key.slice(1)}<input name={'address['+key+']'} defaultValue={user.address?.[key]} /></label>)}</div>
        <div className="cp-actions"><button type="reset" disabled={busy} onClick={() => {setNotice(null);setPreview('');}}>Reset changes</button>
          <button className="cp-primary" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button></div>
      </form>
      {notice && <p role={notice.role}>{notice.text}</p>}
    </section>
  </CustomerPage>;
}
