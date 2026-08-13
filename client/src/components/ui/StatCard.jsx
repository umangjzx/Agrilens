export default function StatCard({ label, value, delta, deltaDirection = 'up', ring }) {
  return (
    <div className="stat-card">
      <div className="flex-between">
        <div>
          <span>{label}</span>
          <b>{value}</b>
          {delta && <span className={deltaDirection === 'up' ? 'delta-up' : 'delta-down'}>{delta}</span>}
        </div>
        {ring !== undefined && (
          <div className="ring" style={{ '--pct': ring }}>
            <span>{ring}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
