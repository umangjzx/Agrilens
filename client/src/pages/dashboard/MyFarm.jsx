import { useEffect, useState } from 'react';
import { getFarms, createFarm, updateFarm, deleteFarm } from '../../api/farms';
import { useToast } from '../../context/ToastContext';
import { CROP_OPTIONS, SOIL_TYPES, IRRIGATION_TYPES } from '../../data/content';
import Icon from '../../components/ui/Icon';

const empty = { name: '', location: '', sizeAcres: '', soilType: 'Loamy', irrigationType: 'Drip', primaryCrop: 'Rice' };

export default function MyFarm() {
  const { showToast } = useToast();
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // farm object or null
  const [form, setForm] = useState(empty);
  const [showForm, setShowForm] = useState(false);

  function load() {
    setLoading(true);
    getFarms()
      .then(setFarms)
      .catch((err) => showToast(err.response?.data?.message || 'Could not load farms.', 'error'))
      .finally(() => setLoading(false));
  }
  useEffect(load, []);

  function openNew() { setEditing(null); setForm(empty); setShowForm(true); }
  function openEdit(farm) { setEditing(farm); setForm({ ...farm, sizeAcres: farm.sizeAcres }); setShowForm(true); }

  async function handleSave(e) {
    e.preventDefault();
    try {
      const payload = { ...form, sizeAcres: Number(form.sizeAcres) };
      if (editing) {
        await updateFarm(editing._id, payload);
        showToast('Farm updated.');
      } else {
        await createFarm(payload);
        showToast('Farm added.');
      }
      setShowForm(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not save farm.', 'error');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this farm? This cannot be undone.')) return;
    try {
      await deleteFarm(id);
      showToast('Farm deleted.');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not delete farm.', 'error');
    }
  }

  return (
    <div>
      <div className="page-header">
        <div><h1>My Farm</h1><p>Manage every field you operate from one place.</p></div>
        <button className="btn btn-primary" onClick={openNew}><Icon name="plus" size={15} />Add Farm</button>
      </div>

      {showForm && (
        <form className="card mt-16" onSubmit={handleSave}>
          <h4 style={{ marginBottom: 16 }}>{editing ? 'Edit Farm' : 'New Farm'}</h4>
          <div className="form-grid">
            <div className="field"><label>Farm Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field"><label>Location</label><input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div className="field"><label>Size (acres)</label><input type="number" step="0.1" required value={form.sizeAcres} onChange={(e) => setForm({ ...form, sizeAcres: e.target.value })} /></div>
            <div className="field"><label>Primary Crop</label><select value={form.primaryCrop} onChange={(e) => setForm({ ...form, primaryCrop: e.target.value })}>{CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Soil Type</label><select value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })}>{SOIL_TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>Irrigation Type</label><select value={form.irrigationType} onChange={(e) => setForm({ ...form, irrigationType: e.target.value })}>{IRRIGATION_TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
          </div>
          <div className="flex gap-12"><button className="btn btn-primary">Save Farm</button><button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button></div>
        </form>
      )}

      <div className="grid-3 mt-24">
        {loading && [1, 2].map((i) => <div key={i} className="skeleton" style={{ height: 160 }} />)}
        {!loading && farms.length === 0 && <p className="text-soft">No farms yet — add your first farm above.</p>}
        {farms.map((farm) => (
          <div className="card" key={farm._id}>
            <div className="flex-between"><h4>{farm.name}</h4><span className="badge badge-green">{farm.primaryCrop}</span></div>
            <p className="text-soft mt-8" style={{ fontSize: 13 }}><Icon name="location" size={13} /> {farm.location}</p>
            <div className="result-row"><b>Size</b><span>{farm.sizeAcres} acres</span></div>
            <div className="result-row"><b>Soil</b><span>{farm.soilType}</span></div>
            <div className="result-row"><b>Irrigation</b><span>{farm.irrigationType}</span></div>
            <div className="flex gap-8 mt-16">
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(farm)}><Icon name="edit" size={13} />Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(farm._id)}><Icon name="trash" size={13} />Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
