import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { getDashboardOverview } from '../../api/dashboard';
import StatCard from '../../components/ui/StatCard';

export default function Overview() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardOverview().then(setData).catch((err) => setError(err.response?.data?.message || 'Could not load dashboard.'));
  }, []);

  if (error) return <p className="error-text">{error}</p>;
  if (!data) return <SkeletonOverview />;

  const { metric, farms, recentScans, notifications, weather, market } = data;
  const moistureChart = metric.soilMoistureWeek.map((v, i) => ({ day: `D${i + 1}`, moisture: v }));
  const marketChart = market.prices[0]?.trend7d.map((v, i) => ({ day: `D${i + 1}`, price: v })) || [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back{farms[0] ? `, ${farms[0].name}` : ''}</h1>
          <p>Here's what's happening across your farm today.</p>
        </div>
        <Link to="/dashboard/disease-detection" className="btn btn-primary">Scan a Crop</Link>
      </div>

      <div className="grid-4 mt-16">
        <StatCard label="Crop Health" value={`${metric.cropHealth}%`} ring={metric.cropHealth} />
        <StatCard label="Soil Moisture" value={`${metric.soilMoistureWeek.at(-1)}%`} delta="+4% vs last week" />
        <StatCard label="Expected Yield" value={`+${metric.yieldPredictionPct}%`} delta="vs last season" />
        <StatCard label="Market — Rice" value={`₹${market.prices[0]?.currentPrice}`} delta={`${market.prices[0]?.changePct > 0 ? '+' : ''}${market.prices[0]?.changePct}%`} deltaDirection={market.prices[0]?.changePct >= 0 ? 'up' : 'down'} />
      </div>

      <div className="panel-split mt-24">
        <div className="card">
          <div className="flex-between"><h4>Soil Moisture Trend</h4><span className="badge badge-blue">7 days</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={moistureChart}>
              <XAxis dataKey="day" stroke="var(--ink-soft)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="moisture" stroke="#38BDF8" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="flex-between"><h4>Market Price — {market.prices[0]?.crop}</h4>{market.demoMode && <span className="badge badge-amber">Demo Data</span>}</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={marketChart}>
              <XAxis dataKey="day" stroke="var(--ink-soft)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="price" fill="#16A34A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel-split mt-24">
        <div className="card">
          <h4 className="mt-8" style={{ marginBottom: 14 }}>Weather {weather?.demoMode && <span className="badge badge-amber">Demo</span>}</h4>
          {weather ? (
            <>
              <div className="flex gap-12" style={{ alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 36 }}>{Math.round(weather.current.temperature)}°C</span>
                <span className="text-soft">{weather.current.condition} · {weather.current.humidity}% humidity</span>
              </div>
              {weather.alerts?.[0] && <p className="text-soft mt-16" style={{ fontSize: 13 }}>⚠️ {weather.alerts[0].message}</p>}
            </>
          ) : <p className="text-soft">Weather unavailable.</p>}
        </div>
        <div className="card">
          <h4 style={{ marginBottom: 14 }}>Recent Notifications</h4>
          {notifications.length === 0 && <p className="text-soft" style={{ fontSize: 13.5 }}>You're all caught up.</p>}
          {notifications.map((n) => (
            <div key={n._id} className="result-row"><b>{n.icon} {n.title}</b></div>
          ))}
        </div>
      </div>

      <div className="card mt-24">
        <div className="flex-between"><h4>Recent Disease Scans</h4><Link to="/dashboard/disease-detection" className="text-emerald" style={{ fontSize: 13, fontWeight: 600 }}>New scan</Link></div>
        {recentScans.length === 0 ? (
          <p className="text-soft mt-16" style={{ fontSize: 13.5 }}>No scans yet — upload a crop photo to get started.</p>
        ) : (
          <table className="mt-16">
            <thead><tr><th>Diagnosis</th><th>Confidence</th><th>Date</th></tr></thead>
            <tbody>
              {recentScans.map((s) => (
                <tr key={s._id}><td>{s.diagnosis}</td><td>{s.confidence}%</td><td>{new Date(s.createdAt).toLocaleDateString()}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function SkeletonOverview() {
  return (
    <div>
      <div className="skeleton" style={{ height: 32, width: 260, marginBottom: 24 }} />
      <div className="grid-4">
        {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton" style={{ height: 90 }} />)}
      </div>
    </div>
  );
}
