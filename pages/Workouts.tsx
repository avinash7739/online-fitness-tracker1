
import React, { useState, useEffect } from 'react';
import { EXERCISES } from '../constants';
import { WorkoutLog } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Workouts: React.FC = () => {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [exerciseId, setExerciseId] = useState(EXERCISES[0].id);
  const [duration, setDuration] = useState(30);
  const [weight, setWeight] = useState(70);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = () => {
    setIsLoading(true);
    const saved = localStorage.getItem('fitfocus_logs');
    if (saved) {
      setLogs(JSON.parse(saved));
    }
    setIsLoading(false);
  };

  const addWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    const exercise = EXERCISES.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    const calories = Math.round(exercise.metValue * weight * (duration / 60));

    const newLog: WorkoutLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString(),
      exerciseId,
      exerciseName: exercise.name,
      duration,
      weight,
      caloriesBurned: calories,
    };

    const newLogs = [newLog, ...logs];
    setLogs(newLogs);
    localStorage.setItem('fitfocus_logs', JSON.stringify(newLogs));
  };

  const removeLog = (id: string) => {
    const newLogs = logs.filter(l => l.id !== id);
    setLogs(newLogs);
    localStorage.setItem('fitfocus_logs', JSON.stringify(newLogs));
  };

  const chartData = [...logs].reverse().slice(-7).map(l => ({
    name: l.date.split('/')[0] + '/' + l.date.split('/')[1],
    calories: l.caloriesBurned
  }));

  const totalCalories = logs.reduce((sum, l) => sum + l.caloriesBurned, 0);

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Activity Protocol</h1>
          <p className="text-slate-500 font-medium italic">Continuous monitoring of physiological output.</p>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-[32px] flex items-center gap-6 shadow-2xl">
          <div className="w-16 h-16 bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 rounded-2xl flex items-center justify-center shadow-inner">
            <i className="fa-solid fa-fire text-3xl"></i>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">AGGREGATE EXPENDITURE</p>
            <p className="text-4xl font-black text-white leading-none tracking-tighter">
              {totalCalories.toLocaleString()} <span className="text-sm font-bold text-slate-600 ml-1">KCAL</span>
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <section className="bg-slate-900/40 border border-slate-800 p-8 rounded-[40px] shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform text-white">
             <i className="fa-solid fa-dumbbell text-9xl"></i>
          </div>
          
          <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-white">
            Register Session
          </h2>
          
          <form onSubmit={addWorkout} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Exercise Modality</label>
              <select 
                value={exerciseId}
                onChange={(e) => setExerciseId(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl bg-slate-950 border border-slate-800 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all appearance-none font-bold text-slate-200"
              >
                {EXERCISES.map(ex => (
                  <option key={ex.id} value={ex.id} className="bg-slate-900">{ex.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Minutes</label>
                <input 
                  type="number" 
                  min="1"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full px-5 py-4 rounded-2xl bg-slate-950 border border-slate-800 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-black text-slate-100"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Mass (KG)</label>
                <input 
                  type="number" 
                  min="30"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="w-full px-5 py-4 rounded-2xl bg-slate-950 border border-slate-800 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-black text-slate-100"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 btn-primary rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl active:scale-95 flex items-center justify-center gap-3 mt-4"
            >
              <i className="fa-solid fa-plus-circle"></i>
              Append Data
            </button>
          </form>
        </section>

        <section className="xl:col-span-2 bg-slate-900/40 border border-slate-800 p-8 rounded-[40px] shadow-sm">
          <div className="flex items-center justify-between mb-10 px-2">
            <h2 className="text-2xl font-black text-white">Expenditure Trend</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">KCAL Output</span>
              </div>
            </div>
          </div>
          
          <div className="h-[320px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#1e293b" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} 
                    dy={12}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontWeight: 800}} 
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0f172a', borderRadius: '20px', border: '1px solid #1e293b', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', padding: '12px'}}
                    itemStyle={{fontWeight: 900, color: '#10b981'}}
                    labelStyle={{fontWeight: 800, marginBottom: '4px', color: '#94a3b8', fontSize: '10px', textTransform: 'uppercase'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="calories" 
                    stroke="#10b981" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorCal)" 
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-700">
                 <i className="fa-solid fa-wave-square text-6xl mb-6 opacity-10"></i>
                 <p className="font-black uppercase tracking-widest text-xs">Waiting for session inputs...</p>
              </div>
            )}
          </div>
        </section>

        <section className="xl:col-span-3">
          <h2 className="text-2xl font-black text-white mb-8 px-2">Historical Logs</h2>
          {isLoading ? (
            <div className="py-20 flex justify-center"><i className="fa-solid fa-spinner fa-spin text-3xl text-emerald-500/50"></i></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {logs.length === 0 ? (
                <div className="col-span-full py-24 text-center border-2 border-dashed border-slate-800 rounded-[48px]">
                   <i className="fa-solid fa-ghost text-5xl text-slate-800 mb-6 block"></i>
                   <p className="text-slate-600 font-black uppercase tracking-[0.2em]">Database currently empty.</p>
                </div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="bg-slate-900 border border-slate-800 p-7 rounded-[32px] hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-900/10 transition-all group flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-950 border border-slate-800 text-emerald-500 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all rounded-2xl flex items-center justify-center shrink-0">
                       <i className="fa-solid fa-heart-pulse text-2xl"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-white truncate text-lg mb-1">{log.exerciseName}</h4>
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{log.date} • {log.duration} MIN</p>
                    </div>
                    <div className="text-right shrink-0">
                       <p className="text-2xl font-black text-emerald-400 tracking-tighter">{log.caloriesBurned}</p>
                       <button 
                         onClick={() => removeLog(log.id)}
                         className="mt-2 text-slate-700 hover:text-red-500 transition-colors p-1"
                       >
                         <i className="fa-solid fa-trash-can text-xs"></i>
                       </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
