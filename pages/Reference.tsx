
import React, { useState } from 'react';
import { EXERCISES } from '../constants';

export const Reference: React.FC = () => {
  const [selectedExId, setSelectedExId] = useState(EXERCISES[0].id);
  const [time, setTime] = useState(60);
  const [weight, setWeight] = useState(75);
  const [search, setSearch] = useState('');

  const selectedEx = EXERCISES.find(ex => ex.id === selectedExId) || EXERCISES[0];
  const calculatedBurn = Math.round(selectedEx.metValue * weight * (time / 60));

  const filteredExercises = EXERCISES.filter(ex => 
    ex.name.toLowerCase().includes(search.toLowerCase()) ||
    ex.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-20">
      <header>
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Technical Directory</h1>
        <p className="text-slate-500 font-medium italic">Standardized metabolic equivalent task (MET) database.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1">
          <div className="sticky top-12 bg-slate-900 border border-slate-800 text-white p-10 rounded-[48px] shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px]"></div>
            
            <h2 className="text-2xl font-black mb-10 flex items-center gap-4 relative z-10">
              <span className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/40">
                <i className="fa-solid fa-bolt text-white text-sm"></i>
              </span>
              Expenditure Proj.
            </h2>

            <div className="space-y-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Active Parameter</label>
                <select 
                  value={selectedExId}
                  onChange={(e) => setSelectedExId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white font-bold focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all appearance-none shadow-inner"
                >
                  {EXERCISES.map(ex => (
                    <option key={ex.id} value={ex.id} className="bg-slate-900">{ex.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Duration (MIN)</label>
                  <input 
                    type="number" 
                    value={time}
                    onChange={(e) => setTime(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white font-black focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-inner"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Mass (KG)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white font-black focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="pt-10 pb-6 text-center">
                <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">PROJECTED BURN</p>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-8xl font-black text-white tracking-tighter">{calculatedBurn}</span>
                  <span className="text-slate-600 font-black text-sm self-end mb-5 uppercase">Kcal</span>
                </div>
              </div>

              <div className="p-6 bg-slate-950/50 rounded-[32px] border border-slate-800 text-[11px] text-slate-500 leading-relaxed font-semibold italic">
                <i className="fa-solid fa-circle-info mr-2 text-emerald-500"></i>
                Calibrated against MET Index: <strong className="text-white not-italic">{selectedEx.metValue}</strong>.
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-[48px] shadow-sm overflow-hidden">
            <div className="p-10 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <h3 className="font-black text-2xl text-white">Exercise Registry</h3>
              <div className="relative group min-w-[320px]">
                <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-emerald-500 transition-colors"></i>
                <input 
                  type="text" 
                  placeholder="Query technical data..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-14 pr-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none w-full font-bold text-slate-300 transition-all placeholder:text-slate-700"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-950/50 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                    <th className="px-12 py-6">ID / MODALITY</th>
                    <th className="px-12 py-6">TECHNICAL CATEGORY</th>
                    <th className="px-12 py-6">MET VALUE</th>
                    <th className="px-12 py-6 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filteredExercises.map(ex => (
                    <tr key={ex.id} className="hover:bg-slate-800/30 transition-all group">
                      <td className="px-12 py-7 font-black text-white group-hover:text-emerald-400 transition-colors text-lg tracking-tight">
                        {ex.name}
                      </td>
                      <td className="px-12 py-7">
                        <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border ${
                          ex.category === 'Cardio' ? 'bg-blue-500/5 text-blue-400 border-blue-500/20' :
                          ex.category === 'Strength' ? 'bg-orange-500/5 text-orange-400 border-orange-500/20' :
                          ex.category === 'HIIT' ? 'bg-red-500/5 text-red-400 border-red-500/20' :
                          'bg-emerald-500/5 text-emerald-400 border-emerald-500/20'
                        }`}>
                          {ex.category}
                        </span>
                      </td>
                      <td className="px-12 py-7 text-slate-500 font-mono font-black text-lg">{ex.metValue.toFixed(2)}</td>
                      <td className="px-12 py-7 text-right">
                        <button 
                          onClick={() => {
                            setSelectedExId(ex.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-slate-800 text-slate-400 hover:bg-emerald-600 hover:text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-sm"
                        >
                          Projection
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredExercises.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-12 py-40 text-center text-slate-700">
                         <i className="fa-solid fa-database text-6xl mb-6 opacity-5"></i>
                         <p className="font-black uppercase tracking-[0.3em] text-sm">Registry entry not found.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
