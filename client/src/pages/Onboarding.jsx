import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createFarm } from '../api/farms';
import { useToast } from '../context/ToastContext';
import { CROP_OPTIONS, SOIL_TYPES, IRRIGATION_TYPES, GOALS } from '../data/content';
import Icon from '../components/ui/Icon';

const STEPS = ['Farm Basics', 'Location', 'Farm Details', 'Goals', 'Complete'];

export default function Onboarding() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [farm, setFarm] = useState({
    name: '', location: '', sizeAcres: '', soilType: 'Loamy', irrigationType: 'Drip',
    primaryCrop: 'Rice', secondaryCrops: [], goals: [],
  });

  function toggleGoal(g) {
    setFarm((f) => ({ ...f, goals: f.goals.includes(g) ? f.goals.filter((x) => x !== g) : [...f.goals, g] }));
  }

  async function finish() {
    setSaving(true);
    try {
      await createFarm({ ...farm, sizeAcres: Number(farm.sizeAcres) || 1 });
      showToast('Farm profile created!');
      navigate('/dashboard');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not save farm.', 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="onboard-shell">
      <div className="step-dots">
        {STEPS.map((s, i) => <span key={s} className={i <= step ? 'active' : ''} />)}
      </div>
      <p className="text-soft" style={{ fontSize: 12.5, marginBottom: 6, fontFamily: 'var(--font-label)' }}>STEP {step + 1} OF {STEPS.length}</p>
      <h2 style={{ fontSize: 26, marginBottom: 24 }}>{STEPS[step]}</h2>

      {step === 0 && (
        <div>
          <div className="field"><label>Farm Name</label><input value={farm.name} onChange={(e) => setFarm({ ...farm, name: e.target.value })} placeholder="Green Valley Farm" /></div>
          <div className="field"><label>Farm Size (acres)</label><input type="number" min="0.1" step="0.1" value={farm.sizeAcres} onChange={(e) => setFarm({ ...farm, sizeAcres: e.target.value })} placeholder="5" /></div>
        </div>
      )}

      {step === 1 && (
        <div>
          <div className="field">
            <label>Farm Location</label>
            <input value={farm.location} onChange={(e) => setFarm({ ...farm, location: e.target.value })} placeholder="Coimbatore, Tamil Nadu" />
          </div>
          <div className="card flex gap-12" style={{ alignItems: 'center' }}>
            <Icon name="location" size={22} className="text-emerald" />
            <p className="text-soft" style={{ fontSize: 13 }}>Precise map-pin selection can be added later with a mapping library (e.g. React Leaflet) — for now, a location name powers weather and regional recommendations.</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="form-grid">
            <div className="field">
              <label>Soil Type</label>
              <select value={farm.soilType} onChange={(e) => setFarm({ ...farm, soilType: e.target.value })}>
                {SOIL_TYPES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Irrigation Type</label>
              <select value={farm.irrigationType} onChange={(e) => setFarm({ ...farm, irrigationType: e.target.value })}>
                {IRRIGATION_TYPES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="field">
            <label>Primary Crop</label>
            <select value={farm.primaryCrop} onChange={(e) => setFarm({ ...farm, primaryCrop: e.target.value })}>
              {CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="field">
          <label>What are your main farming goals?</label>
          <div className="chip-select">
            {GOALS.map((g) => (
              <div key={g} className={`chip-option ${farm.goals.includes(g) ? 'selected' : ''}`} onClick={() => toggleGoal(g)}>{g}</div>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="card">
          <h4 style={{ marginBottom: 12 }}>Your farm profile</h4>
          <div className="result-row"><b>Name</b><span>{farm.name || 'Untitled Farm'}</span></div>
          <div className="result-row"><b>Location</b><span>{farm.location || '—'}</span></div>
          <div className="result-row"><b>Size</b><span>{farm.sizeAcres || 1} acres</span></div>
          <div className="result-row"><b>Soil</b><span>{farm.soilType}</span></div>
          <div className="result-row"><b>Primary Crop</b><span>{farm.primaryCrop}</span></div>
          <div className="result-row"><b>Goals</b><span>{farm.goals.join(', ') || 'None selected'}</span></div>
        </div>
      )}

      <div className="flex-between mt-24">
        <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</button>
        {step < STEPS.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>Continue</button>
        ) : (
          <button className="btn btn-primary" disabled={saving} onClick={finish}>{saving ? 'Saving…' : 'Go to Dashboard'}</button>
        )}
      </div>
    </div>
  );
}
