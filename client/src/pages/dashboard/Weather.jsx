import { useEffect, useState } from 'react';
import { getWeather } from '../../api/agri';
import { useToast } from '../../context/ToastContext';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Weather() {
  const { showToast } = useToast();
  const [city, setCity] = useState('Coimbatore');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  function load(c) {
    setLoading(true);
    getWeather(c)
      .then(setData)
      .catch((err) => showToast(err.response?.data?.message || 'Could not load weather.', 'error'))
      .finally(() => setLoading(false));
  }
  useEffect(() => load(city), []);

  return (
    <div>
      <div className="page-header">
        <div><h1>Weather Intelligence</h1><p>7-day forecast and agriculture alerts for your farm.</p></div>
        {data?.demoMode && <span className="badge badge-amber">DEMO MODE — set WEATHER_API_KEY for live data</span>}
      </div>

      <div className="flex gap-8 mt-16" style={{ maxWidth: 360 }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
        <button className="btn btn-primary btn-sm" onClick={() => load(city)}>Update</button>
      </div>

      {loading && <div className="skeleton mt-16" style={{ height: 200 }} />}
      {!loading && data && (
        <>
          <div className="card mt-16">
            <div className="flex-between">
              <div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 44 }}>{Math.round(data.current.temperature)}°C</span>
                <p className="text-soft">{data.current.condition} · Humidity {data.current.humidity}% · Wind {data.current.windKph} km/h{data.current.uvIndex != null && ` · UV ${data.current.uvIndex}`}</p>
              </div>
            </div>
            {data.alerts.map((a) => (
              <div key={a.message} className="badge badge-amber mt-16" style={{ display: 'block', width: 'fit-content' }}>⚠️ {a.message}</div>
            ))}
          </div>

          <div className="card mt-16">
            <h4 style={{ marginBottom: 12 }}>7-Day Forecast</h4>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data.forecast}>
                <XAxis dataKey="date" stroke="var(--ink-soft)" fontSize={11} tickFormatter={(d) => d.slice(5)} />
                <Tooltip contentStyle={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 12 }} />
                <Line type="monotone" dataKey="tempMax" stroke="#F2B705" strokeWidth={2} dot={false} name="Max °C" />
                <Line type="monotone" dataKey="tempMin" stroke="#38BDF8" strokeWidth={2} dot={false} name="Min °C" />
              </LineChart>
            </ResponsiveContainer>
            <div className="grid-4 mt-16">
              {data.forecast.map((d) => (
                <div key={d.date} className="stat-card">
                  <span>{d.date.slice(5)}</span>
                  <b style={{ fontSize: 16 }}>{d.tempMax}° / {d.tempMin}°</b>
                  <span className="text-soft">{d.condition} · {d.rainfallProbability}% rain</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
