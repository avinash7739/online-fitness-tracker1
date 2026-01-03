
import React, { useState } from 'react';
import { getStatus } from '../serverData';

export const ServerPage: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const status = getStatus();

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  const routeDetails = [
    { method: 'GET', path: '/api/workout', desc: 'Sync all historical physiological logs', auth: 'Bearer' },
    { method: 'POST', path: '/api/workout', desc: 'Append telemetry to distributed database', auth: 'Bearer' },
    { method: 'GET', path: '/api/status', desc: 'Cluster heart-beat diagnostic', auth: 'Public' },
  ];

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2 flex items-center gap-4">
            <span className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/40">
              <i className="fa-solid fa-server text-white text-xl"></i>
            </span>
            Core Systems
          </h1>
          <p className="text-slate-500 font-medium italic">Zenith Cloud-Native Infrastructure & API Telemetry.</p>
        </div>
        <div className="flex items-center gap-3 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-900/10">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
          Cluster: Online (US-EAST-1)
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="bg-slate-900 border border-slate-800 text-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
             <i className="fa-solid fa-code-branch text-9xl"></i>
          </div>
          
          <h2 className="text-xl font-black mb-8 flex items-center gap-3 text-indigo-400 uppercase tracking-widest relative z-10">
            <i className="fa-solid fa-terminal text-sm"></i>
            Environment Config
          </h2>
          
          <div className="space-y-8 relative z-10">
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl font-mono text-indigo-300 text-xs shadow-inner leading-relaxed">
              <p className="mb-1"><span className="text-slate-600">const</span> PORT = <span className="text-emerald-400">3000</span>;</p>
              <p className="mb-1">app.use(cors());</p>
              <p>app.use(express.json());</p>
            </div>
            
            <div className="space-y-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-600">Current Uptime</span>
                <span className="text-white">{status.uptime}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-600">Runtime Context</span>
                <span className="text-emerald-400 font-black">Production / Node.js</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-600">DBMS Interface</span>
                <span className="text-indigo-400">PgSQL Connector</span>
              </div>
            </div>
            
            <button 
              onClick={handleSync}
              disabled={isSyncing}
              className="w-full py-5 mt-6 bg-slate-950 hover:bg-indigo-600 border border-slate-800 hover:border-indigo-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95"
            >
              <i className={`fa-solid ${isSyncing ? 'fa-spinner fa-spin' : 'fa-power-off'}`}></i>
              {isSyncing ? 'Recalibrating...' : 'Force System Restart'}
            </button>
          </div>
        </section>

        <section className="lg:col-span-2 bg-slate-900 border border-slate-800 p-10 rounded-[48px] shadow-sm">
          <h2 className="text-xl font-black mb-10 flex items-center gap-3 text-white uppercase tracking-widest">
            <i className="fa-solid fa-route text-amber-500 text-sm"></i>
            Gateway Documentation
          </h2>

          <div className="overflow-hidden border border-slate-800 rounded-3xl bg-slate-950">
            <table className="w-full text-left">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="px-8 py-6 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Protocol</th>
                  <th className="px-8 py-6 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Path</th>
                  <th className="px-8 py-6 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Telemetry Definition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {routeDetails.map((route, i) => (
                  <tr key={i} className="hover:bg-slate-800/20 transition-all group">
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black border ${
                        route.method === 'GET' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {route.method}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-mono text-xs text-slate-300 font-bold">{route.path}</td>
                    <td className="px-8 py-6 text-[10px] text-slate-500 font-bold italic">"{route.desc}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <i className="fa-solid fa-code text-indigo-400"></i>
              Standard Response JSON
            </h3>
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 overflow-x-auto shadow-inner">
              <pre className="text-indigo-300 text-xs font-mono leading-relaxed group">
{`{
  "header": {
    "status": 200,
    "uuid": "7c12-92kd3-fe11"
  },
  "payload": {
    "collection": "Workouts",
    "size": 1,
    "entries": [
      {
        "id": "srv-92kd3",
        "exercise": "Cycling (Intense)",
        "duration": 45,
        "kcal": 320,
        "iso_timestamp": "${new Date().toISOString()}"
      }
    ]
  }
}`}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
