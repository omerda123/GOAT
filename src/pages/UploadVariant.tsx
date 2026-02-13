import React from 'react';
import { Link } from 'react-router-dom';

const UploadVariant: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display overflow-hidden">
      <header className="h-16 border-b border-white/5 bg-background-dark/95 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-background-dark font-bold">star</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-white font-black text-sm tracking-tighter">GOAT</span>
            <span className="text-[9px] text-primary font-bold tracking-[0.2em] uppercase">The Arena</span>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-6 ml-10 text-[11px] font-black uppercase tracking-[0.15em]">
          <Link to="/discovery" className="text-slate-400 hover:text-white transition-colors">Discover</Link>
          <Link to="/discovery" className="text-slate-400 hover:text-white transition-colors">Leaderboards</Link>
        </nav>
        <div className="flex-1 max-w-xl px-12 hidden md:block">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-lg group-focus-within:text-primary transition-colors">search</span>
            <input className="w-full bg-card-dark border-none ring-1 ring-white/10 focus:ring-primary/40 focus:outline-none rounded-full py-2 pl-12 pr-4 text-sm transition-all text-slate-100 placeholder:text-slate-500" placeholder="Search the Arena..." type="text"/>
          </div>
        </div>
        <div className="flex items-center gap-5 shrink-0">
          <button className="bg-brand-blue hover:bg-blue-600 text-white px-5 py-2 rounded-full font-black text-[11px] uppercase tracking-widest transition-all shadow-lg shadow-blue-500/10">
            Upload Work
          </button>
          <button className="relative text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-2xl">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full ring-2 ring-background-dark"></span>
          </button>
          <Link to="/profile" className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/10 hover:ring-primary transition-all">
            <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ660TW9GnJ4b6zjMaUQawf9yhDFzbptydi9U0Pza8IHYdZq6B_LWm4p5nghJkWVrRnl1qv10TyZgmUa9clQkYpx6Yw6lIKeniBnnuiETaorp6YVs3tne3Pshzcy890A9cMRUjsxbvPddZ-whPSPRlRa5WQM_youcJpWjJb-jjw4qw3lKM4YB31WftO1d18t1FqvtdfLI1Pp-vk1PKz0NqrWqKUuhSb9XxJ2czASceP8yLNUhidZB2hf4Lfs4tomI4RHQ_UPijr4C4"/>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <section className="hidden lg:flex flex-1 p-12 items-center justify-center relative bg-gradient-to-br from-background-dark to-surface-dark overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-primary blur-[120px] rounded-full"></div>
          </div>
          <div className="w-full max-w-2xl aspect-[4/3] dashed-border rounded-xl flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:bg-primary/5 transition-all duration-500">
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full group-hover:blur-3xl transition-all"></div>
              <span className="material-symbols-outlined text-8xl text-primary relative z-10">cloud_upload</span>
            </div>
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Drop your masterpiece here</h2>
            <p className="text-slate-400 max-w-sm mb-8 font-medium text-sm">High-resolution images or videos supported. Unleash your visual dominance (Max 500MB).</p>
            <button className="px-8 py-4 bg-transparent border-2 border-primary/30 text-primary rounded-lg hover:bg-primary hover:text-background-dark transition-all font-black uppercase tracking-[0.2em] text-[11px]">
              Browse Files
            </button>
            <div className="mt-12 flex gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark rounded-full border border-white/5">
                <span className="material-symbols-outlined text-lg text-primary">image</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">PNG / JPG</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark rounded-full border border-white/5">
                <span className="material-symbols-outlined text-lg text-primary">movie</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">MP4 / MOV</span>
              </div>
            </div>
          </div>
        </section>

        <aside className="w-full lg:w-[480px] xl:w-[560px] bg-surface-dark flex flex-col h-full border-l border-white/5 overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 xl:p-12">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-1 bg-primary"></div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Submission Portal</h3>
            </div>
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Masterpiece Title</label>
                  <input className="w-full bg-card-dark border-none ring-1 ring-white/5 focus:ring-primary focus:outline-none rounded-lg p-4 text-slate-100 placeholder:text-slate-600 transition-all font-medium text-sm" placeholder="e.g. Neo-Tokyo Renaissance" type="text"/>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Lore & Description</label>
                  <textarea className="w-full bg-card-dark border-none ring-1 ring-white/5 focus:ring-primary focus:outline-none rounded-lg p-4 text-slate-100 placeholder:text-slate-600 transition-all resize-none font-medium text-sm" placeholder="Describe the vision behind the craft..." rows={4}></textarea>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Select Your Arena</label>
                  <span className="text-[9px] text-primary bg-primary/10 px-2 py-1 rounded-sm font-black tracking-widest uppercase">Required</span>
                </div>
                <div className="relative mb-6">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl">search</span>
                  <input className="w-full bg-background-dark/50 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:outline-none rounded-full py-3 pl-12 pr-4 text-sm transition-all font-medium" placeholder="Search categories..." type="text"/>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-primary text-background-dark font-black text-[10px] uppercase tracking-widest transition-all">3D Art</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Branding</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Motion</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Typography</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">UI/UX</button>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5">
                <div className="bg-card-dark border border-white/5 p-6 rounded-xl relative overflow-hidden group hover:border-primary/20 transition-all">
                  <div className="flex items-start justify-between relative z-10">
                    <div className="space-y-2 max-w-[75%]">
                      <h4 className="font-black text-xs uppercase tracking-widest flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-xl">military_tech</span>
                        Competitive Edge
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">Boost your global GOAT Score. Enabling this enters this piece into official rankings for the selected Arena.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input defaultChecked className="sr-only peer" type="checkbox"/>
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-transparent after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary peer-checked:after:bg-white"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 border-t border-white/5 bg-surface-dark/95 backdrop-blur-sm flex items-center gap-4">
            <button className="flex-1 py-4 px-4 border border-white/10 hover:border-primary/60 text-slate-400 hover:text-primary font-black text-[11px] uppercase tracking-[0.2em] rounded-lg transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">visibility</span>
              Preview
            </button>
            <button className="flex-[2] py-4 px-6 bg-primary text-background-dark font-black text-[11px] uppercase tracking-[0.2em] rounded-lg transition-all hover:scale-[1.02] active:scale-95 shadow-[0_10px_30px_rgba(242,185,13,0.3)] flex items-center justify-center gap-3">
              Unleash the GOAT
              <span className="material-symbols-outlined text-xl">bolt</span>
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default UploadVariant;
