import { useState } from 'react';
import { getYieldPrediction } from '../../api/agri';
import { useToast } from '../../context/ToastContext';
import { CROP_OPTIONS, IRRIGATION_TYPES } from '../../data/content';

const DEFAULTS = { crop: 'Wheat', farmSizeAcres: 5, soilQuality: 'Good', rainfallMm: 90, temperature: 22, fertilizerUsageKgPerAcre: 120, irrigationType: 'Drip' };

export default function YieldPrediction() {
  const { showToast } = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      setResult(await getYieldPrediction(form));
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not predict yield.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-header"><div><h1>Crop Yield Prediction</h1><p>Estimate harvest volume and revenue before the season ends.</p></div></div>
      <div className="panel-split">
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field"><label>Crop</label><select value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })}>{CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Farm Size (acres)</label><input type="number" step="0.1" value={form.farmSizeAcres} onChange={(e) => setForm({ ...form, farmSizeAcres: Number(e.target.value) })} /></div>
            <div className="field"><label>Soil Quality</label><select value={form.soilQuality} onChange={(e) => setForm({ ...form, soilQuality: e.target.value })}>{['Poor', 'Average', 'Good', 'Excellent'].map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Irrigation Type</label><select value={form.irrigationType} onChange={(e) => setForm({ ...form, irrigationType: e.target.value })}>{IRRIGATION_TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Rainfall (mm)</label><input type="number" value={form.rainfallMm} onChange={(e) => setForm({ ...form, rainfallMm: Number(e.target.value) })} /></div>
            <div className="field"><label>Temperature (°C)</label><input type="number" value={form.temperature} onChange={(e) => setForm({ ...form, temperature: Number(e.target.value) })} /></div>
            <div className="field"><label>Fertilizer (kg/acre)</label><input type="number" value={form.fertilizerUsageKgPerAcre} onChange={(e) => setForm({ ...form, fertilizerUsageKgPerAcre: Number(e.target.value) })} /></div>
          </div>
          <button className="btn btn-primary btn-block mt-16" disabled={loading}>{loading ? 'Predicting…' : 'Predict Yield'}</button>
        </form>

        <div className="card">
          {!result && <p className="text-soft">Submit your farm inputs to get a yield forecast.</p>}
          {result && (
            <>
              <div className="flex-between"><h3 style={{ fontSize: 22 }}>{result.predictedYieldTons} tons</h3><span className="badge badge-green">{result.confidence}% confidence</span></div>
              <div className="result-row"><b>Per Acre</b><span>{result.yieldPerAcreTons} tons/acre</span></div>
              <div className="result-row"><b>Expected Revenue</b><span>₹{result.expectedRevenueINR.toLocaleString()}</span></div>
              <div className="mt-16">
                <b style={{ fontFamily: 'var(--font-label)', fontSize: 13 }}>Factors Affecting Yield</b>
                <div className="flex gap-8 mt-8" style={{ flexWrap: 'wrap' }}>
                  {result.factorsAffectingYield.map((f) => (
                    <span key={f.factor} className={`badge ${f.impact === 'Positive' ? 'badge-green' : 'badge-red'}`}>{f.factor}: {f.impact}</span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
