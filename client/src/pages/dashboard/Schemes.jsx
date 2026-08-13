import { useEffect, useState } from 'react';
import { getSchemes } from '../../api/agri';
import Icon from '../../components/ui/Icon';

export default function Schemes() {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => { getSchemes({ search }).then(setData); }, [search]);

  return (
    <div>
      <div className="page-header">
        <div><h1>Government Schemes</h1><p>Subsidies and support programs relevant to your farm.</p></div>
        <span className="badge badge-amber">Reference data — verify on official portals before applying</span>
      </div>

      <div className="topbar-search mt-16" style={{ width: 320 }}>
        <Icon name="search" size={15} />
        <input placeholder="Search schemes…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid-3 mt-24">
        {!data && [1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 200 }} />)}
        {data?.schemes.map((s) => (
          <div className="card" key={s.id}>
            <span className="badge badge-blue">{s.category}</span>
            <h4 style={{ marginTop: 12, fontSize: 16 }}>{s.name}</h4>
            <p className="text-soft mt-8" style={{ fontSize: 13.5 }}>{s.description}</p>
            <div className="result-row mt-16"><b>Eligibility</b></div>
            <p className="text-soft" style={{ fontSize: 12.5 }}>{s.eligibility}</p>
            <div className="result-row mt-8"><b>Benefits</b></div>
            <p className="text-soft" style={{ fontSize: 12.5 }}>{s.benefits}</p>
            <p className="text-soft mt-16" style={{ fontSize: 11.5, fontStyle: 'italic' }}>How to apply: {s.applicationProcess}</p>
          </div>
        ))}
        {data && data.schemes.length === 0 && <p className="text-soft">No schemes match your search.</p>}
      </div>
    </div>
  );
}
