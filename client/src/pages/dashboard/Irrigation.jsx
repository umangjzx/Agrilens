import { useState } from 'react';
import { getIrrigation } from '../../api/agri';
import { useToast } from '../../context/ToastContext';
import { CROP_OPTIONS, SOIL_TYPES } from '../../data/content';

const DEFAULTS = { crop: 'Rice', soilMoisture: 40, temperature: 30, humidity: 55, rainfallForecastMm: 5, soilType: 'Loamy', farmAreaAcres: 2 };

export default function Irrigation() {
  const { showToast } = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      setResult(await getIrrigation(form));
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not get irrigation recommendation.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-header"><div><h1>Smart Irrigation</h1><p>Get a precise watering recommendation based on soil, weather, and crop needs.</p></div></div>
      <div className="panel-split">
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field"><label>Crop</label><select value={form.crop} onChange={(e) => setForm({ ...form, crop: e.target.value })}>{CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Soil Type</label><select value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })}>{SOIL_TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Soil Moisture (%)</label><input type="number" value={form.soilMoisture} onChange={(e) => setForm({ ...form, soilMoisture: Number(e.target.value) })} /></div>
            <div className="field"><label>Temperature (°C)</label><input type="number" value={form.temperature} onChange={(e) => setForm({ ...form, temperature: Number(e.target.value) })} /></div>
            <div className="field"><label>Humidity (%)</label><input type="number" value={form.humidity} onChange={(e) => setForm({ ...form, humidity: Number(e.target.value) })} /></div>
            <div className="field"><label>Rainfall Forecast (mm)</label><input type="number" value={form.rainfallForecastMm} onChange={(e) => setForm({ ...form, rainfallForecastMm: Number(e.target.value) })} /></div>
            <div className="field"><label>Farm Area (acres)</label><input type="number" step="0.1" value={form.farmAreaAcres} onChange={(e) => setForm({ ...form, farmAreaAcres: Number(e.target.value) })} /></div>
          </div>
          <button className="btn btn-primary btn-block mt-16" disabled={loading}>{loading ? 'Calculating…' : 'Get Recommendation'}</button>
        </form>

        <div className="card">
          {!result && <p className="text-soft">Submit farm conditions to get an irrigation plan.</p>}
          {result && (
            <>
              <div className="flex-between"><h3 style={{ fontSize: 20 }}>Irrigation Required</h3><span className={`badge ${result.irrigationRequired ? 'badge-blue' : 'badge-green'}`}>{result.irrigationRequired ? 'YES' : 'NO'}</span></div>
              {result.irrigationRequired && (
                <>
                  <div className="result-row"><b>Recommended Water</b><span>{result.recommendedWaterLitres.toLocaleString()} L</span></div>
                  <div className="result-row"><b>Duration</b><span>{result.recommendedDurationMinutes} min</span></div>
                  <div className="result-row"><b>Best Time</b><span>{result.bestTime}</span></div>
                </>
              )}
              <p className="text-soft mt-16" style={{ fontSize: 13.5, fontStyle: 'italic' }}>"{result.reason}"</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
