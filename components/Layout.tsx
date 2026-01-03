
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  user: { name: string; isLoggedIn: boolean };
}

export const Layout: React.FC<LayoutProps> = ({ children, user }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: 'fa-house' },
    { path: '/bmi', label: 'BMI Analysis', icon: 'fa-scale-balanced' },
    { path: '/workouts', label: 'Workout Log', icon: 'fa-dumbbell' },
    { path: '/reference', label: 'Reference', icon: 'fa-book-open' },
    { path: '/server', label: 'System Core', icon: 'fa-server' },
    { path: '/about', label: 'Our Team', icon: 'fa-id-card' },
  ];

  if (!user.isLoggedIn && location.pathname !== '/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#020617] text-slate-100">
      {/* Sidebar - Desktop */}
      <nav className="hidden md:flex flex-col w-72 bg-[#0a0f1e] border-r border-slate-800/50 p-8 sticky top-0 h-screen overflow-hidden">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/40">
            <i className="fa-solid fa-mountain-sun text-white text-xl"></i>
          </div>
          <span className="text-2xl font-black tracking-tight text-white">ZENITH</span>
        </div>

        <div className="flex-1 space-y-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 px-4">Workspace</p>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                location.pathname === item.path 
                ? 'nav-link-active' 
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-emerald-400'
              }`}
            >
              <i className={`fa-solid ${item.icon} w-5 text-lg group-hover:scale-110 transition-transform`}></i>
              <span className="font-semibold">{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-auto pt-8 border-t border-slate-800">
          <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-3xl flex items-center gap-4 mb-6 transition-all hover:bg-slate-800/80">
            <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-emerald-500/20 shrink-0">
               <img src={`https://picsum.photos/seed/${user.name}/80/80`} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Elite Member</p>
            </div>
          </div>
          <button 
            onClick={() => window.location.hash = '#/login'}
            className="w-full py-4 text-slate-500 hover:text-red-400 hover:bg-red-500/5 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            Sign Out
          </button>
        </div>
      </nav>

      {/* Mobile Top Nav */}
      <nav className="md:hidden bg-[#0a0f1e]/80 backdrop-blur-md border-b border-slate-800 text-white p-5 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <i className="fa-solid fa-mountain-sun text-white text-sm"></i>
          </div>
          <span className="text-xl font-black tracking-tighter">ZENITH</span>
        </div>
        <div className="flex items-center gap-4">
           <Link to="/workouts" className="text-slate-400 hover:text-emerald-400"><i className="fa-solid fa-heart-pulse"></i></Link>
           <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-slate-700">
              <img src={`https://picsum.photos/seed/${user.name}/40/40`} alt="Avatar" />
           </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 bg-[#0a0f1e]/90 backdrop-blur-xl border border-slate-800 rounded-3xl flex justify-around items-center px-4 z-50 shadow-2xl">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all ${
              location.pathname === item.path ? 'text-emerald-400 scale-110' : 'text-slate-500'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
          </Link>
        ))}
      </nav>
    </div>
  );
};
