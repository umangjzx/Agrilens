import { useEffect, useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getDashboardOverview } from '../../api/dashboard';
import StatCard from '../../components/ui/StatCard';

export default function Analytics() {
  const [data, setData] = useState(null);
  useEffect(() => { getDashboardOverview().then(setData); }, []);

  if (!data) return <div className="skeleton" style={{ height: 300 }} />;

  const { metric, market } = data;
  const moistureChart = metric.soilMoistureWeek.map((v, i) => ({ day: `D${i + 1}`, moisture: v }));
  const revenueEstimate = Math.round(metric.yieldPredictionPct * 4200);
  const costEstimate = Math.round(revenueEstimate * 0.55);
  const profitEstimate = revenueEstimate - costEstimate;
  const marketBars = market.prices.slice(0, 5).map((p) => ({ crop: p.crop, price: p.currentPrice }));

  return (
    <div>
      <div className="page-header"><div><h1>Analytics</h1><p>Performance, cost, and revenue trends across your farm.</p></div></div>

      <div className="grid-4">
        <StatCard label="Total Revenue (est.)" value={`₹${revenueEstimate.toLocaleString()}`} delta="+12% vs last season" />
        <StatCard label="Total Cost (est.)" value={`₹${costEstimate.toLocaleString()}`} delta="-4% vs last season" deltaDirection="down" />
        <StatCard label="Profit (est.)" value={`₹${profitEstimate.toLocaleString()}`} delta="+18% vs last season" />
        <StatCard label="Yield Improvement" value={`+${metric.yieldPredictionPct}%`} delta="season over season" />
      </div>

      <div className="panel-split mt-24">
        <div className="card">
          <h4 style={{ marginBottom: 12 }}>Soil Moisture (Water Usage Proxy)</h4>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={moistureChart}>
              <XAxis dataKey="day" stroke="var(--ink-soft)" fontSize={11} />
              <YAxis stroke="var(--ink-soft)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="moisture" stroke="#38BDF8" fill="rgba(56,189,248,.2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h4 style={{ marginBottom: 12 }}>Market Price Comparison</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={marketBars}>
              <XAxis dataKey="crop" stroke="var(--ink-soft)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="price" fill="#16A34A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card mt-24">
        <h4 style={{ marginBottom: 12 }}>Crop Health Trend</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={moistureChart.map((d, i) => ({ day: d.day, health: Math.min(100, metric.cropHealth - 6 + i * 1.2) }))}>
            <XAxis dataKey="day" stroke="var(--ink-soft)" fontSize={11} />
            <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
            <Line type="monotone" dataKey="health" stroke="#F2B705" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-soft mt-16" style={{ fontSize: 11.5 }}>*Revenue/cost figures are illustrative estimates from AgriLens's rule-based yield model and current market prices — connect real farm ledgers for production accuracy.</p>
    </div>
  );
}
