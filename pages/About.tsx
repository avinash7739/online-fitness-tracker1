
import React from 'react';

export const About: React.FC = () => {
  const developers = [
    {
      name: "ASHUTOSH TRIPATHI",
      role: "Lead Frontend Engineer",
      bio: "Architecting high-fidelity, high-performance interfaces that bridge the gap between human intuition and data complexity.",
      icon: "fa-code",
      color: "from-blue-600 to-indigo-700 shadow-blue-900/40"
    },
    {
      name: "AVINASH PATEL",
      role: "System Architect",
      bio: "Engineered scalable cloud-native infrastructure capable of processing high-velocity biological data streams with zero latency.",
      icon: "fa-server",
      color: "from-emerald-600 to-teal-700 shadow-emerald-900/40"
    },
    {
      name: "SAVITA PANT",
      role: "Full Stack Developer",
      bio: "Specializing in the seamless integration of distributed backend services with responsive, data-driven consumer applications.",
      icon: "fa-layer-group",
      color: "from-violet-600 to-purple-700 shadow-purple-900/40"
    }
  ];

  return (
    <div className="space-y-16 pb-24">
      <header className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl font-black text-white tracking-tighter">Engineering the Summit</h1>
        <p className="text-slate-500 text-xl font-medium leading-relaxed italic">
          Zenith is a pinnacle of modern fitness technology, developed by a cross-functional team dedicated to physiological excellence.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {developers.map((dev, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-[48px] p-10 shadow-2xl hover:border-emerald-500/20 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform">
               <i className={`fa-solid ${dev.icon} text-9xl text-white`}></i>
            </div>
            
            <div className={`w-16 h-16 bg-gradient-to-br ${dev.color} rounded-2xl flex items-center justify-center mb-8 shadow-xl relative z-10`}>
              <i className={`fa-solid ${dev.icon} text-white text-2xl`}></i>
            </div>
            
            <h3 className="text-2xl font-black text-white mb-2 relative z-10 tracking-tight">{dev.name}</h3>
            <p className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.2em] mb-6 relative z-10">{dev.role}</p>
            <p className="text-slate-400 leading-relaxed font-medium mb-10 relative z-10 text-sm">
              {dev.bio}
            </p>
            
            <div className="flex gap-4 pt-8 border-t border-slate-800 relative z-10">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-white hover:text-black transition-all">
                <i className="fa-brands fa-linkedin-in text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-white hover:text-black transition-all">
                <i className="fa-brands fa-github text-sm"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-white hover:text-black transition-all">
                <i className="fa-solid fa-envelope text-sm"></i>
              </a>
            </div>
          </div>
        ))}
      </div>

      <section className="bg-slate-900/50 border border-slate-800 rounded-[56px] p-16 text-center text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[120px]"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-6 tracking-tight">Technical Vision</h2>
          <p className="text-slate-500 max-w-3xl mx-auto leading-relaxed text-lg font-medium italic">
            "Our philosophy is centered on the democratization of technical physiological data. By abstracting complex metabolic science into intuitive behavioral nudges, we empower users to reach their absolute peak potential."
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-10 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-microchip text-emerald-500"></i>
              Edge Computing
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
              Predictive Logic
            </div>
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-shield-halved text-emerald-500"></i>
              Data Encapsulation
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
