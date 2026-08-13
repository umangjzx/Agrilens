import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useToast } from '../../context/ToastContext';
import { subscribeNewsletter } from '../../api/misc';
import { useState } from 'react';

export default function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  async function handleSubscribe() {
    if (!email.includes('@')) return showToast('Enter a valid email to subscribe.', 'error');
    try {
      const res = await subscribeNewsletter(email);
      showToast(res.message);
      setEmail('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Subscription failed.', 'error');
    }
  }

  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="logo"><div className="logo-mark"><Icon name="crop" size={18} /></div>AgriLens</div>
          <p className="text-soft mt-16" style={{ fontSize: 13.5, maxWidth: 280 }}>
            AI-powered farming assistant helping growers detect disease, predict yield, and farm sustainably.
          </p>
          <div className="flex gap-8 mt-16">
            <input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ flex: 1 }} />
            <button className="btn btn-primary btn-sm" onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>
        <div>
          <h5 style={{ fontFamily: 'var(--font-label)', fontSize: 13.5, marginBottom: 14 }}>Quick Links</h5>
          <ul><li><a href="/#features">Features</a></li><li><Link to="/register">Get Started</Link></li><li><a href="/#pricing">Pricing</a></li><li><a href="/#faq">FAQ</a></li></ul>
        </div>
        <div>
          <h5 style={{ fontFamily: 'var(--font-label)', fontSize: 13.5, marginBottom: 14 }}>Resources</h5>
          <ul><li><Link to="/dashboard/schemes">Government Schemes</Link></li><li><a href="#">Documentation</a></li><li><a href="#">Support</a></li></ul>
        </div>
        <div>
          <h5 style={{ fontFamily: 'var(--font-label)', fontSize: 13.5, marginBottom: 14 }}>Company</h5>
          <ul><li><a href="#">About</a></li><li><a href="#">Privacy Policy</a></li><li><Link to="/login">Login</Link></li></ul>
        </div>
      </div>
      <div className="container flex-between mt-24" style={{ paddingTop: 24, borderTop: '1px solid var(--line)', fontSize: 12.5 }} >
        <span className="text-soft">© 2026 AgriLens. All rights reserved.</span>
        <span className="text-soft">Built with the MERN stack.</span>
      </div>
    </footer>
  );
}
