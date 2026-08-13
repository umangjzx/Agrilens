import { useState } from 'react';
import { getSoilAnalysis } from '../../api/agri';
import { useToast } from '../../context/ToastContext';

const DEFAULTS = { n: 45, p: 25, k: 22, ph: 6.5, moisture: 45, temperature: 27, organicCarbon: 0.7 };

export default function SoilAnalysis() {
  const { showToast } = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      setResult(await getSoilAnalysis(form));
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not analyze soil.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    ['n', 'Nitrogen (N)'], ['p', 'Phosphorus (P)'], ['k', 'Potassium (K)'],
    ['ph', 'pH'], ['moisture', 'Moisture (%)'], ['temperature', 'Temperature (°C)'], ['organicCarbon', 'Organic Carbon (%)'],
  ];

  return (
    <div>
      <div className="page-header"><div><h1>Soil Analysis</h1><p>Enter your latest soil test readings for a health score and recommendations.</p></div></div>
      <div className="panel-split">
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map(([key, label]) => (
              <div className="field" key={key}>
                <label>{label}</label>
                <input type="number" step="0.1" value={form[key]} onChange={(e) => setForm({ ...form, [key]: Number(e.target.value) })} required />
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-block mt-16" disabled={loading}>{loading ? 'Scoring…' : 'Analyze Soil'}</button>
        </form>

        <div className="card">
          {!result && <p className="text-soft">Submit your soil readings to see a health score.</p>}
          {result && (
            <>
              <div className="flex" style={{ justifyContent: 'center', marginBottom: 16 }}>
                <div className="ring" style={{ '--pct': result.healthScore, width: 110, height: 110 }}>
                  <span style={{ fontSize: 22 }}>{result.healthScore}</span>
                </div>
              </div>
              <p style={{ textAlign: 'center', fontFamily: 'var(--font-label)', fontSize: 13, marginBottom: 16 }}>Soil Health Score</p>
              {result.deficiencies.length > 0 && (
                <div className="mt-8">
                  <b style={{ fontFamily: 'var(--font-label)', fontSize: 13 }}>Deficiencies</b>
                  <ul style={{ marginTop: 8, paddingLeft: 18, fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.8 }}>
                    {result.deficiencies.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
              )}
              <div className="result-row mt-16"><b>Irrigation</b><span>{result.irrigationRecommendation}</span></div>
              <div className="result-row" style={{ borderBottom: 'none' }}><b>Fertilizer</b><span style={{ textAlign: 'right', maxWidth: 240 }}>{result.fertilizerSuggestion}</span></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
