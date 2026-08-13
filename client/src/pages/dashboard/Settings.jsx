import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { updateProfile, changePassword } from '../../api/settings';
import { LANGUAGES } from '../../data/content';

export default function Settings() {
  const { user, updateUserInPlace } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [profile, setProfile] = useState({ name: user?.name || '', farmName: user?.farmName || '', location: user?.location || '' });
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [language, setLanguage] = useState('en');
  const [notifPrefs, setNotifPrefs] = useState({ weather: true, disease: true, market: false });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  async function handleProfileSave(e) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await updateProfile(profile);
      updateUserInPlace(updated);
      showToast('Profile updated.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not update profile.', 'error');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSave(e) {
    e.preventDefault();
    setSavingPw(true);
    try {
      await changePassword(pw);
      showToast('Password updated.');
      setPw({ currentPassword: '', newPassword: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not change password.', 'error');
    } finally {
      setSavingPw(false);
    }
  }

  return (
    <div>
      <div className="page-header"><div><h1>Settings</h1><p>Manage your profile, preferences, and security.</p></div></div>

      <div className="panel-split">
        <form className="card" onSubmit={handleProfileSave}>
          <h4 style={{ marginBottom: 16 }}>Profile</h4>
          <div className="field"><label>Full Name</label><input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
          <div className="field"><label>Email</label><input value={user?.email} disabled style={{ opacity: 0.6 }} /></div>
          <div className="field"><label>Farm Name</label><input value={profile.farmName} onChange={(e) => setProfile({ ...profile, farmName: e.target.value })} /></div>
          <div className="field"><label>Location</label><input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} /></div>
          <button className="btn btn-primary" disabled={savingProfile}>{savingProfile ? 'Saving…' : 'Save Profile'}</button>
        </form>

        <div>
          <form className="card" onSubmit={handlePasswordSave}>
            <h4 style={{ marginBottom: 16 }}>Security</h4>
            <div className="field"><label>Current Password</label><input type="password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} required /></div>
            <div className="field"><label>New Password</label><input type="password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} required /></div>
            <button className="btn btn-primary" disabled={savingPw}>{savingPw ? 'Updating…' : 'Change Password'}</button>
          </form>

          <div className="card mt-24">
            <h4 style={{ marginBottom: 16 }}>Preferences</h4>
            <div className="flex-between mt-8"><span style={{ fontSize: 14 }}>Theme</span><button className="btn btn-ghost btn-sm" onClick={toggleTheme} type="button">{theme === 'dark' ? 'Dark' : 'Light'}</button></div>
            <div className="flex-between mt-16"><span style={{ fontSize: 14 }}>Language</span>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ width: 140 }}>
                {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>
            <div className="mt-16" style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
              <span style={{ fontSize: 13, fontFamily: 'var(--font-label)', fontWeight: 600 }}>Notifications</span>
              {Object.keys(notifPrefs).map((key) => (
                <label key={key} className="flex-between mt-8" style={{ fontSize: 13.5, fontWeight: 400, cursor: 'pointer' }}>
                  <span style={{ textTransform: 'capitalize' }}>{key} alerts</span>
                  <input type="checkbox" checked={notifPrefs[key]} onChange={(e) => setNotifPrefs({ ...notifPrefs, [key]: e.target.checked })} />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
