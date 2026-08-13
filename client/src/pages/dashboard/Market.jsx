import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getMarket } from '../../api/agri';

export default function Market() {
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getMarket().then((d) => {
      setData(d);
      setSelected(d.prices[0]?.crop);
    });
  }, []);

  if (!data) return <div className="skeleton" style={{ height: 300 }} />;

  const active = data.prices.find((p) => p.crop === selected);
  const chartData = active?.trend30d.map((v, i) => ({ day: i + 1, price: v })) || [];

  return (
    <div>
      <div className="page-header">
        <div><h1>Market Intelligence</h1><p>Track prices across major crops and time your sale.</p></div>
        {data.demoMode && <span className="badge badge-amber">DEMO MODE — set MARKET_API_KEY for live data</span>}
      </div>

      <table className="mt-16">
        <thead><tr><th>Crop</th><th>Price</th><th>Change</th><th>Best Time to Sell</th><th></th></tr></thead>
        <tbody>
          {data.prices.map((p) => (
            <tr key={p.crop} style={{ cursor: 'pointer', background: p.crop === selected ? 'var(--paper-2)' : 'transparent' }} onClick={() => setSelected(p.crop)}>
              <td><b>{p.crop}</b></td>
              <td>₹{p.currentPrice.toLocaleString()} <span className="text-soft" style={{ fontSize: 11 }}>{p.unit}</span></td>
              <td><span className={p.changePct >= 0 ? 'delta-up' : 'delta-down'}>{p.changePct >= 0 ? '▲' : '▼'} {Math.abs(p.changePct)}%</span></td>
              <td style={{ fontSize: 12.5 }}>{p.bestTimeToSell}</td>
              <td><button className="btn btn-ghost btn-sm">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {active && (
        <div className="card mt-24">
          <h4 style={{ marginBottom: 12 }}>{active.crop} — 30-Day Trend</h4>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="var(--ink-soft)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="price" stroke="#16A34A" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
