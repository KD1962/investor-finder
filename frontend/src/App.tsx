import { useState, useEffect } from 'react';
import axios from 'axios';

interface Investor {
  id: number;
  organization_name: string;
  partner_name?: string;
  email?: string;
  website?: string;
  hq_country?: string;
  portfolio_sectors?: string;
}

function App() {
  const [investors, setInvestors] = useState<Investor[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/investors')
      .then(res => setInvestors(res.data))
      .catch(err => console.error(err));
  }, []);

  const filtered = investors.filter(i => 
    i.organization_name.toLowerCase().includes(search.toLowerCase()) ||
    (i.hq_country && i.hq_country.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">🌱 AgTech Investors</h1>
        
        <input
          type="text"
          placeholder="Search country or company..."
          className="w-full px-5 py-4 border rounded-2xl text-lg mb-6 focus:outline-none focus:ring-4 focus:ring-green-200"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="space-y-4">
          {filtered.length === 0 && <p className="text-center text-gray-500 py-8">No results yet. Add some data!</p>}
          
          {filtered.map((inv) => (
            <div key={inv.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-xl text-green-900">{inv.organization_name}</h3>
              {inv.partner_name && <p className="text-gray-600">Partner: {inv.partner_name}</p>}
              {inv.hq_country && <p className="text-sm text-gray-500 mt-1">📍 {inv.hq_country}</p>}
              {inv.email && <p className="text-blue-600 mt-2 text-sm">{inv.email}</p>}
              {inv.website && (
                <a href={inv.website} target="_blank" className="text-green-600 underline text-sm block mt-2">
                  Visit Website →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
