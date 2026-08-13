import { useState } from 'react';
import { getCropRecommendation } from '../../api/agri';
import { useToast } from '../../context/ToastContext';

const DEFAULTS = { n: 90, p: 42, k: 43, temperature: 26, humidity: 80, ph: 6.5, rainfall: 220 };

export default function CropRecommendation() {
  const { showToast } = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function setField(key, value) { setForm((f) => ({ ...f, [key]: value })); }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await getCropRecommendation(form);
      setResult(data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not get a recommendation.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    ['n', 'Nitrogen (N)', 'kg/ha'], ['p', 'Phosphorus (P)', 'kg/ha'], ['k', 'Potassium (K)', 'kg/ha'],
    ['temperature', 'Temperature', '°C'], ['humidity', 'Humidity', '%'], ['ph', 'Soil pH', ''], ['rainfall', 'Rainfall', 'mm'],
  ];

  return (
    <div>
      <div className="page-header"><div><h1>Crop Recommendation</h1><p>Rule-based engine modeled on soil and climate inputs — swap in a trained classifier anytime.</p></div></div>
      <div className="panel-split">
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map(([key, label, unit]) => (
              <div className="field" key={key}>
                <label>{label} {unit && <span className="text-soft">({unit})</span>}</label>
                <input type="number" step="0.1" value={form[key]} onChange={(e) => setField(key, Number(e.target.value))} required />
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-block mt-16" disabled={loading}>{loading ? 'Analyzing…' : 'Get Recommendation'}</button>
        </form>

        <div className="card">
          {!result && <p className="text-soft">Fill in your soil and climate readings to get a crop recommendation.</p>}
          {result && (
            <>
              <div className="flex-between"><h3 style={{ fontSize: 22 }}>{result.recommendedCrop}</h3><span className="badge badge-green">{result.confidence}% match</span></div>
              <div className="result-row"><b>Expected Yield</b><span>{result.expectedYield}</span></div>
              <div className="result-row"><b>Suitable Season</b><span>{result.suitableSeason}</span></div>
              <div className="result-row"><b>Water Requirement</b><span>{result.waterRequirement}</span></div>
              <div className="result-row"><b>Duration</b><span>{result.estimatedDuration}</span></div>
              <div className="result-row"><b>Fertilizer</b><span style={{ textAlign: 'right', maxWidth: 220 }}>{result.recommendedFertilizer}</span></div>
              <div className="mt-16">
                <b style={{ fontFamily: 'var(--font-label)', fontSize: 13 }}>Alternative Crops</b>
                <div className="flex gap-8 mt-8" style={{ flexWrap: 'wrap' }}>
                  {result.alternativeCrops.map((c) => <span key={c} className="badge badge-blue">{c}</span>)}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
