import React from 'react';
import { Link } from 'react-router-dom';

const Upload: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display overflow-hidden">
      <header className="h-20 border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary text-background-dark px-3 py-1 edgy-logo font-black text-2xl tracking-tighter shadow-[4px_4px_0px_rgba(242,185,13,0.3)] group-hover:shadow-[2px_2px_0px_rgba(242,185,13,0.3)] transition-all">
            GOAT
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em]">
          <Link to="/discovery" className="flex items-center gap-2 hover:text-primary transition-colors text-slate-400 hover:text-white">
            <span className="material-symbols-outlined text-lg">explore</span>
            Discover
          </Link>
          <Link to="/discovery" className="flex items-center gap-2 hover:text-primary transition-colors text-slate-400 hover:text-white">
            <span className="material-symbols-outlined text-lg">leaderboard</span>
            Leaderboards
          </Link>
          <Link to="/discovery" className="flex items-center gap-2 hover:text-primary transition-colors text-slate-400 hover:text-white">
            <span className="material-symbols-outlined text-lg">search</span>
            Search
          </Link>
          <Link to="/upload" className="flex items-center gap-2 text-primary border-b-2 border-primary pb-1">
            <span className="material-symbols-outlined text-lg">upload</span>
            Upload Work
          </Link>
        </nav>
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors relative">
            <span className="material-symbols-outlined text-2xl">notifications</span>
            <span className="hidden md:inline">Notifications</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <div className="flex items-center gap-3 pl-6 border-l border-white/10">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary">Pro Creator</p>
              <p className="text-xs font-bold">@alex_king</p>
            </div>
            <Link to="/profile" className="group flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg border-2 border-primary/30 p-0.5 group-hover:border-primary transition-all">
                <img alt="Creator profile avatar" className="w-full h-full object-cover rounded-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ660TW9GnJ4b6zjMaUQawf9yhDFzbptydi9U0Pza8IHYdZq6B_LWm4p5nghJkWVrRnl1qv10TyZgmUa9clQkYpx6Yw6lIKeniBnnuiETaorp6YVs3tne3Pshzcy890A9cMRUjsxbvPddZ-whPSPRlRa5WQM_youcJpWjJb-jjw4qw3lKM4YB31WftO1d18t1FqvtdfLI1Pp-vk1PKz0NqrWqKUuhSb9XxJ2czASceP8yLNUhidZB2hf4Lfs4tomI4RHQ_UPijr4C4"/>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-white transition-colors">expand_more</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <section className="hidden lg:flex flex-1 p-12 items-center justify-center relative bg-gradient-to-br from-background-dark to-surface-dark/40 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-primary blur-[120px] rounded-full"></div>
          </div>
          <div className="w-full max-w-2xl aspect-[4/3] dashed-border rounded-xl flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:bg-primary/5 transition-all duration-500">
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full group-hover:blur-3xl transition-all"></div>
              <span className="material-symbols-outlined text-8xl text-primary relative z-10">cloud_upload</span>
            </div>
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Drop your masterpiece here</h2>
            <p className="text-slate-400 max-w-sm mb-8 font-medium">High-resolution images or videos supported. Unleash your visual dominance (Max 500MB).</p>
            <button className="px-8 py-4 bg-transparent border-2 border-primary/30 text-primary rounded-lg hover:bg-primary hover:text-background-dark transition-all font-black uppercase tracking-[0.2em] text-xs">
              Browse Files
            </button>
            <div className="mt-12 flex gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark rounded-full border border-primary/10">
                <span className="material-symbols-outlined text-lg text-primary">image</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">PNG / JPG</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark rounded-full border border-primary/10">
                <span className="material-symbols-outlined text-lg text-primary">movie</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">MP4 / MOV</span>
              </div>
            </div>
          </div>
        </section>

        <aside className="w-full lg:w-[480px] xl:w-[560px] bg-surface-dark flex flex-col h-full border-l border-primary/10 overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 xl:p-12">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-1 bg-primary"></div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-primary">Submission Portal</h3>
            </div>
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Masterpiece Title</label>
                  <input className="w-full bg-card-dark border-none ring-1 ring-white/5 focus:ring-primary focus:outline-none rounded-lg p-4 text-slate-100 placeholder:text-slate-600 transition-all font-medium" placeholder="e.g. Neo-Tokyo Renaissance" type="text"/>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Lore & Description</label>
                  <textarea className="w-full bg-card-dark border-none ring-1 ring-white/5 focus:ring-primary focus:outline-none rounded-lg p-4 text-slate-100 placeholder:text-slate-600 transition-all resize-none font-medium" placeholder="Describe the vision behind the craft..." rows={4}></textarea>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Select Your Arena</label>
                  <span className="text-[9px] text-primary bg-primary/10 px-2 py-1 rounded-sm font-black tracking-widest">REQUIRED</span>
                </div>
                <div className="relative mb-6">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl">search</span>
                  <input className="w-full bg-background-dark/50 border-none ring-1 ring-white/5 focus:ring-primary/40 focus:outline-none rounded-full py-3 pl-12 pr-4 text-sm transition-all font-medium" placeholder="Search categories..." type="text"/>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar no-scrollbar scroll-smooth">
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-primary text-background-dark font-black text-[10px] uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(242,185,13,0.2)]">3D Art</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Branding</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Motion</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">Typography</button>
                  <button className="flex-shrink-0 px-5 py-2 rounded-full bg-card-dark border border-white/10 hover:border-primary/50 text-slate-400 font-black text-[10px] uppercase tracking-widest transition-all hover:text-primary">UI/UX</button>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5">
                <div className="bg-card-dark/40 border border-white/5 p-6 rounded-xl relative overflow-hidden group hover:border-primary/20 transition-all">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 blur-3xl rounded-full"></div>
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
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10 translate-x-1/2 -translate-y-1/2"></div>
    </div>
  );
};

export default Upload;
