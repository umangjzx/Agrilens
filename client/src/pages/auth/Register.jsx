import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Icon from '../../components/ui/Icon';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', farmName: '', location: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(form);
      showToast('Account created! Let\'s set up your farm.');
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <Link to="/" className="logo" style={{ marginBottom: 20 }}>
          <div className="logo-mark"><Icon name="crop" size={18} className="text-white" /></div>AgriLens
        </Link>
        <h2>Create your account</h2>
        <p className="sub">Start farming smarter in under a minute.</p>
        <form onSubmit={handleSubmit}>
          <div className="field"><label>Full Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ravi Kumar" /></div>
          <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></div>
          <div className="field"><label>Password</label><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" /></div>
          <div className="form-grid">
            <div className="field"><label>Farm Name (optional)</label><input value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} placeholder="Green Valley Farm" /></div>
            <div className="field"><label>Location (optional)</label><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Coimbatore, TN" /></div>
          </div>
          {error && <p className="error-text">{error}</p>}
          <button className="btn btn-primary btn-block mt-16" disabled={loading}>{loading ? 'Creating account…' : 'Create Account'}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
