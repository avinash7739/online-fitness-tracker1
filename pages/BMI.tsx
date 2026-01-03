
import React, { useState, useEffect } from 'react';
import { BMIInfo } from '../types';

interface Suggestion {
  name: string;
  benefit: string;
  intensity: string;
}

interface Plan {
  healthTip: string;
  suggestions: Suggestion[];
}

const STATIC_PLANS: Record<string, Plan> = {
  'Underweight': {
    healthTip: "Focus on consuming more nutrient-dense calories and incorporating strength training to build muscle.",
    suggestions: [
      { name: "Strength Training", benefit: "Helps build muscle mass", intensity: "Moderate" },
      { name: "Bodyweight Squats", benefit: "Strengthens lower body", intensity: "Low" }
    ]
  },
  'Normal weight': {
    healthTip: "You are in a healthy range. Focus on maintaining flexibility and mental well-being.",
    suggestions: [
      { name: "Hatha Yoga", benefit: "Improves flexibility and reduces stress", intensity: "Low" },
      { name: "Vinyasa Flow", benefit: "Enhances core strength and balance", intensity: "Moderate" },
      { name: "Sun Salutations", benefit: "Full body stretch and mindfulness", intensity: "Low" }
    ]
  },
  'Overweight': {
    healthTip: "Focus on consistent cardiovascular activity to improve heart health and manage weight.",
    suggestions: [
      { name: "Brisk Running", benefit: "High calorie burn and cardiovascular health", intensity: "High" },
      { name: "Cycling", benefit: "Effective fat burning with lower joint impact", intensity: "Moderate" },
      { name: "Swimming", benefit: "Full body workout with zero impact", intensity: "Moderate" }
    ]
  },
  'Obesity': {
    healthTip: "Start with low-impact movements to protect your joints while improving stamina.",
    suggestions: [
      { name: "Power Walking", benefit: "Safe and effective for weight management", intensity: "Low" },
      { name: "Water Aerobics", benefit: "Zero pressure on joints", intensity: "Low" }
    ]
  }
};

export const BMI: React.FC = () => {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(175);
  const [bmiInfo, setBmiInfo] = useState<BMIInfo | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);

  const calculateBMI = () => {
    if (height <= 0) return;
    const hMeters = height / 100;
    const bmiValue = weight / (hMeters * hMeters);
    let category = '';
    let color = '';

    if (bmiValue < 18.5) {
      category = 'Underweight';
      color = 'text-blue-400';
    } else if (bmiValue < 25) {
      category = 'Normal weight';
      color = 'text-emerald-400';
    } else if (bmiValue < 30) {
      category = 'Overweight';
      color = 'text-amber-400';
    } else {
      category = 'Obesity';
      color = 'text-red-400';
    }

    setBmiInfo({ bmi: parseFloat(bmiValue.toFixed(1)), category, color });
    setPlan(STATIC_PLANS[category] || null);
  };

  useEffect(() => {
    calculateBMI();
  }, [weight, height]);

  return (
    <div className="space-y-10 pb-10">
      <header>
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">Metrics Analysis</h1>
        <p className="text-slate-500 font-medium">Precision tracking for physiological performance.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-slate-900/50 border border-slate-800 p-8 rounded-[40px] shadow-sm">
          <h2 className="text-xl font-bold mb-8 flex items-center gap-3 text-white">
            <span className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-calculator text-emerald-500"></i>
            </span>
            Physique Input
          </h2>
          
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Weight (kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={weight}
                    onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white text-xl font-black focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                  />
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 font-black text-xs">KG</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Height (cm)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={height}
                    onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white text-xl font-black focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
                  />
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 font-black text-xs">CM</span>
                </div>
              </div>
            </div>

            {bmiInfo && (
              <div className="p-8 bg-slate-950/50 rounded-3xl border border-slate-800/50 text-center animate-fade-in">
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">BODY MASS INDEX</p>
                <h3 className={`text-7xl font-black mb-1 ${bmiInfo.color} tracking-tighter`}>{bmiInfo.bmi}</h3>
                <p className={`text-lg font-black ${bmiInfo.color} uppercase tracking-[0.2em]`}>{bmiInfo.category}</p>
                
                <div className="mt-10 flex h-2.5 rounded-full overflow-hidden bg-slate-800 shadow-inner">
                  <div className="bg-blue-500 h-full" style={{ width: '18.5%' }}></div>
                  <div className="bg-emerald-500 h-full" style={{ width: '25%' }}></div>
                  <div className="bg-amber-500 h-full" style={{ width: '20%' }}></div>
                  <div className="bg-red-500 h-full" style={{ width: '36.5%' }}></div>
                </div>
                <div className="flex justify-between text-[9px] text-slate-600 mt-3 font-black uppercase tracking-tighter px-1">
                  <span>Under</span>
                  <span>Normal</span>
                  <span>Over</span>
                  <span>Obese</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="bg-slate-900/50 border border-slate-800 p-8 rounded-[40px]">
          <h2 className="text-xl font-bold mb-8 flex items-center gap-3 text-white">
            <span className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-trophy text-amber-500"></i>
            </span>
            Strategy Engine
          </h2>
          
          {plan ? (
            <div className="space-y-8">
              <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                    <i className="fa-solid fa-lightbulb text-6xl text-emerald-400"></i>
                 </div>
                 <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-3">AI PROTOCOL</p>
                 <p className="text-slate-300 leading-relaxed font-semibold italic text-lg">"{plan.healthTip}"</p>
              </div>
              
              <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">RECOMMENDED ACTIVITIES</p>
                {plan.suggestions.map((item, idx) => (
                  <div key={idx} className="flex gap-5 p-6 rounded-[32px] bg-slate-950/30 border border-slate-800 hover:border-emerald-500/30 hover:bg-slate-800/20 transition-all group">
                    <div className="w-14 h-14 bg-slate-900 border border-slate-800 text-emerald-400 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all">
                      <i className={`fa-solid ${bmiInfo?.category === 'Normal weight' ? 'fa-spa' : 'fa-bolt-lightning'} text-2xl`}></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white text-lg truncate">{item.name}</h4>
                        <span className="text-[9px] font-black px-2 py-1 bg-slate-800 text-slate-400 rounded-lg uppercase tracking-wider">
                          {item.intensity}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[400px] flex flex-col items-center justify-center text-center p-10 text-slate-600">
               <i className="fa-solid fa-chart-line text-6xl mb-6 opacity-10"></i>
               <p className="font-bold tracking-wide">Awaiting biological parameters...</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
