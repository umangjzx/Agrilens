import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroScene from '../components/marketing/HeroScene';
import Icon from '../components/ui/Icon';
import { FEATURES, TESTIMONIALS, FAQS, PRICING, STATS } from '../data/content';
import { useToast } from '../context/ToastContext';
import { submitContact } from '../api/misc';

export default function Landing() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  async function handleContact(e) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await submitContact(form);
      showToast(res.message);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not send message.', 'error');
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <Navbar />

      <section className="hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">AI for the Field</span>
            <h1>Empowering Farmers with <span className="accent">Artificial Intelligence</span></h1>
            <p>Analyze crops, detect diseases, predict yields, monitor weather, and receive intelligent farming recommendations — all powered by AI.</p>
            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={() => navigate('/register')}>
                Start Farming Smarter <Icon name="arrowRight" size={15} />
              </button>
              <button className="btn btn-ghost" onClick={() => document.getElementById('how').scrollIntoView({ behavior: 'smooth' })}>
                Explore AI Features
              </button>
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      <div className="stat-strip">
        {STATS.map((s) => (
          <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
        ))}
      </div>
      <section className="section" id="features">
        <div className="section-head">
          <span className="eyebrow">Platform</span>
          <h2>Everything a modern farm needs, in one lens</h2>
          <p>Twelve connected capabilities, from soil to market, working together so every decision is backed by data.</p>
        </div>
        <div className="grid-3">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon"><Icon name={f.icon} size={22} strokeWidth={1.8} /></div>
              <h4 style={{ fontSize: 17, marginBottom: 8 }}>{f.title}</h4>
              <p className="text-soft" style={{ fontSize: 14 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="how">
        <div className="section-head">
          <span className="eyebrow">Process</span>
          <h2>From photo to productivity in five steps</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            ['Upload Image', 'Capture a photo of any crop, leaf, or soil sample directly from your phone.'],
            ['AI Analysis', 'Our engine scans for disease markers, pest signs, and nutrient stress.'],
            ['Prediction', 'AgriLens generates a diagnosis with a confidence score and severity level.'],
            ['Recommendations', 'Get tailored treatment, irrigation, and fertilizer guidance.'],
            ['Increase Productivity', 'Act early, reduce losses, and track yield improvement season over season.'],
          ].map(([title, desc], i) => (
            <div key={title} style={{ display: 'flex', gap: 20, padding: '20px 0' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--paper-2)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--emerald)', flexShrink: 0 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <h4 style={{ fontSize: 16, marginBottom: 4 }}>{title}</h4>
                <p className="text-soft" style={{ fontSize: 13.5, maxWidth: 460 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span className="eyebrow">Voices from the field</span>
          <h2>Farmers trust AgriLens</h2>
        </div>
        <div className="grid-3">
          {TESTIMONIALS.map((t) => (
            <div className="card" key={t.name}>
              <p className="text-soft" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>"{t.text}"</p>
              <div className="flex gap-12">
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,var(--emerald),var(--sky))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div><b style={{ fontSize: 14, display: 'block' }}>{t.name}</b><span className="text-soft" style={{ fontSize: 12 }}>{t.role}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="section-head">
          <span className="eyebrow">Plans</span>
          <h2>Simple pricing, real savings</h2>
        </div>
        <div className="grid-3">
          {PRICING.map((p) => (
            <div className="card" key={p.name} style={p.featured ? { border: '1px solid var(--emerald)', background: 'linear-gradient(160deg, rgba(22,163,74,.1), var(--paper-2))' } : {}}>
              <h4>{p.name}</h4>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '10px 0' }}>{p.price} <span style={{ fontSize: 13, color: 'var(--ink-soft)', fontFamily: 'var(--font-body)' }}>{p.period}</span></div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, color: 'var(--ink-soft)', marginBottom: 20 }}>
                {p.features.map((f) => <li key={f} className="flex gap-8"><Icon name="check" size={15} className="text-emerald" />{f}</li>)}
              </ul>
              <button className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'} btn-block`} onClick={() => navigate('/register')}>{p.cta}</button>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="faq">
        <div className="section-head">
          <span className="eyebrow">Questions</span>
          <h2>Frequently asked</h2>
        </div>
        {FAQS.map((f, i) => (
          <div key={f.q} style={{ borderBottom: '1px solid var(--line)' }}>
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="flex-between"
              style={{ width: '100%', background: 'none', border: 'none', padding: '20px 0', fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}
            >
              {f.q}
              <Icon name="plus" size={16} style={{ transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform .2s' }} />
            </button>
            {openFaq === i && <p className="text-soft" style={{ fontSize: 14, paddingBottom: 18, maxWidth: 620 }}>{f.a}</p>}
          </div>
        ))}
      </section>

      <section className="section" id="contact">
        <div className="section-head">
          <span className="eyebrow">Get in touch</span>
          <h2>Your Farm Has Data. AgriLens Turns It Into Decisions.</h2>
        </div>
        <div className="panel-split">
          <form onSubmit={handleContact}>
            <div className="field"><input placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field"><input type="email" placeholder="Your email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="field"><textarea rows="5" placeholder="Tell us about your farm" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <button className="btn btn-primary btn-block" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
          </form>
          <div className="card">
            <h4 style={{ marginBottom: 12 }}>Ready to grow smarter?</h4>
            <p className="text-soft" style={{ fontSize: 14, marginBottom: 20 }}>Create a free account and get your first crop recommendation in minutes.</p>
            <button className="btn btn-primary btn-block" onClick={() => navigate('/register')}>Start Your Smart Farm</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
