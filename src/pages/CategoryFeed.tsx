import React from 'react';
import { Link } from 'react-router-dom';

const CategoryFeed: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-lg rotate-3 border border-white/10 group-hover:rotate-0 transition-all duration-300">
                <span className="material-symbols-outlined text-4xl text-gold logo-distress">pets</span>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-background-dark"></div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-stencil text-4xl font-black gold-text-gradient logo-distress tracking-tighter italic">GOAT</span>
                <span className="text-[9px] font-black tracking-[0.4em] text-white/40 uppercase ml-1">SIMULATOR STYLE</span>
              </div>
            </Link>
            <div className="hidden xl:flex items-center gap-8 text-sm font-bold tracking-widest uppercase">
              <Link to="/discovery" className="text-gold border-b-2 border-gold pb-1">Discover</Link>
              <Link to="/discovery" className="text-slate-400 hover:text-white transition-colors">Leaderboards</Link>
              <Link to="/discovery" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                <span className="material-icons text-lg">search</span> Search
              </Link>
              <Link to="/upload" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                <span className="material-icons text-lg">cloud_upload</span> Upload Work
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-6 pr-6 border-r border-white/10">
              <div className="relative group cursor-pointer">
                <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-white transition-colors">notifications</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-[10px] flex items-center justify-center rounded-full text-white font-bold border-2 border-background-dark">3</span>
                <span className="hidden lg:inline-block ml-2 text-xs font-bold text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest">Notifications</span>
              </div>
              <Link to="/profile" className="flex items-center gap-3 group cursor-pointer">
                <div className="w-10 h-10 rounded-full border-2 border-primary/50 overflow-hidden ring-2 ring-transparent group-hover:ring-primary/30 transition-all">
                  <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtOWDln5ShFT9XWqb6rL2eLXb6u4yVBe9V10lmzfM2zVDevmLNZq96PqzvEFXMqwFB_2JUAvF60iswDIztqFnILQaQSFw0ievoGVB1S__LqsrFZ1wY87SYSWbNww1TFB6cYSZMkLBmwXN6vwt4yBk6gXbA3fmOI9f_iebjHNe0B1Vi64G1pPxRG6pLed6lstuIcliWamnvoODKaVj6goLVCA2_GL4vUCElQaPVZl_Dm7QJ5_eYu0zBwiIWRK-9_ksikw-g4Su5GPjv"/>
                </div>
                <span className="hidden lg:inline-block text-xs font-bold text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest">Profiles</span>
              </Link>
            </div>
            <button className="bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-xs font-black tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
              GO PRO
            </button>
          </div>
        </div>
      </nav>

      <header className="pt-32 pb-8 px-6 max-w-[1200px] mx-auto border-b border-white/5">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link to="/discovery" className="text-slate-500 hover:text-white transition-colors flex items-center gap-1 text-sm font-bold uppercase tracking-wider">
              <span className="material-icons text-sm">arrow_back</span> Back to Home
            </Link>
          </div>
          <h1 className="text-6xl font-black italic gold-text-gradient tracking-tighter logo-distress uppercase">3D Art Arena</h1>
          <p className="text-slate-400 mt-2 text-lg max-w-xl">Where digital worlds come alive. The current battle for the crown in modeling, texturing, and lighting.</p>
        </div>
      </header>

      <main className="py-12 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-12">
            <article className="bg-surface-dark/40 rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img alt="Artist profile" className="w-12 h-12 rounded-full object-cover border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKiWWVffX0KVIwgY7gI2ypYYPvZI0SLm3crV75U7api2kQZmkILuOeXP2xO7dmcEfP7v35Wr6A-yfyH_9IaLAgdU93Sb7Jh5UrJpDsN9L9fboswdnO8i2M_yxXPRlQCWog-3Mn5xHILwtPEn-VZEkLFHmbuoGMKyAQTq4OKge_sMGI-RRyCFHXhY0Al4H3yXBA5C3sOFaT7ilT4ZV5Bl-T2pAvn2PpEkaPKekU9zOiPsC4hehn0jkERCXi8XzpUI6R1PhgN0RBiTVW"/>
                    <div className="absolute -bottom-1 -right-1 bg-gold text-black text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-background-dark">1</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">@davinci_x</h4>
                    <p className="text-xs font-black text-gold uppercase tracking-widest">Master Crafter • Ranked #1</p>
                  </div>
                </div>
                <button className="text-slate-500 hover:text-white">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              <div className="relative aspect-square w-full bg-black group overflow-hidden">
                <img alt="3D work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEXS_BD5cYdWkWwOcSpUq2G5a-BJjf32eD2bSZHieZv3SuOpt7z1H0pbOiqgfTARVDOVhdYPawzzLS57Ojl_tLrPOo48ez9F-OHX77gj0kFRGNLCFmChpZkuhFgmH_l84_MZKBIpX89D3HVEyjMLn_epnwDqNCzKqYUgmpzwqw_mysJZVYsJiMsuVaYFF8T_Tj3KRkTeBGU8DfyLlWJoNGIdrYhGMSoiyCycMlT6gtC7JcdJwoh5AtaTkM311MEfz_fpxvILPZrTMk"/>
                <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-gold/30 flex items-center gap-3">
                    <span className="text-[10px] font-black text-gold uppercase tracking-widest">GOAT Score</span>
                    <span className="text-2xl font-black text-white italic">98.4</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-6 mb-6">
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-gold transition-colors">diamond</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Rate</span>
                  </button>
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-primary transition-colors">chat_bubble</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Comment</span>
                  </button>
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-white transition-colors">share</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Share</span>
                  </button>
                </div>
                <div>
                  <h3 className="font-bold text-white text-xl mb-2 italic tracking-tight">Cyberpunk Metropolis 2077</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    A deep dive into modular environment design. All assets created in Blender and textured in Substance Painter. The lighting focus was on achieving a high-contrast noir aesthetic with neon accents.
                  </p>
                </div>
              </div>
            </article>

            <article className="bg-surface-dark/40 rounded-3xl border border-white/5 overflow-hidden">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img alt="Artist profile" className="w-12 h-12 rounded-full object-cover border-2 border-slate-400" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtOWDln5ShFT9XWqb6rL2eLXb6u4yVBe9V10lmzfM2zVDevmLNZq96PqzvEFXMqwFB_2JUAvF60iswDIztqFnILQaQSFw0ievoGVB1S__LqsrFZ1wY87SYSWbNww1TFB6cYSZMkLBmwXN6vwt4yBk6gXbA3fmOI9f_iebjHNe0B1Vi64G1pPxRG6pLed6lstuIcliWamnvoODKaVj6goLVCA2_GL4vUCElQaPVZl_Dm7QJ5_eYu0zBwiIWRK-9_ksikw-g4Su5GPjv"/>
                    <div className="absolute -bottom-1 -right-1 bg-slate-400 text-black text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-background-dark">2</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">@marcus_v</h4>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Technical Artist • Ranked #2</p>
                  </div>
                </div>
                <button className="text-slate-500 hover:text-white">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              <div className="relative aspect-square w-full bg-black group overflow-hidden">
                <img alt="3D work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg8h_G25uhJmFItF582aD6DyxD7W4h7bW-qtbgW4TQS-ho4oibrrYhyaIeGJqM9N76CfkuW6eVGJic1_Phnw_oDsl4lOD0Fskh7biI8Y2uAdnDdWLGoYoXdsEhAM5SQs67BdWY4KVOhgrCzz0LWMN0Zf9fbh_19-HtVwKyx1yn7Qc8LCGrKcdI5hJzcP9X1ABKJCAStjd0AA2-X7OVxw-tGPVsKrPL1sR-zlWnCcCFyrySs4XBfvrX6Oohkb64FUvFTGr8pGf0gVti"/>
                <div className="absolute bottom-6 left-6">
                  <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 flex items-center gap-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GOAT Score</span>
                    <span className="text-2xl font-black text-white italic">97.2</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-6 mb-6">
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-gold transition-colors">diamond</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Rate</span>
                  </button>
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-primary transition-colors">chat_bubble</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Comment</span>
                  </button>
                  <button className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-white transition-colors">share</span>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-white">Share</span>
                  </button>
                </div>
                <div>
                  <h3 className="font-bold text-white text-xl mb-2 italic tracking-tight">Mechanical Soul Engine</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    Real-time render exploring complex mechanical linkages and PBR material responses.
                  </p>
                </div>
              </div>
            </article>
          </div>

          <aside className="w-full lg:w-80 shrink-0">
            <div className="sticky top-28 space-y-8">
              <div className="bg-surface-dark/50 backdrop-blur-sm border border-gold/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">workspace_premium</span>
                    Top 5 GOATs
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10">
                      <img alt="User" className="w-full h-full rounded-full border-2 border-gold p-0.5 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKiWWVffX0KVIwgY7gI2ypYYPvZI0SLm3crV75U7api2kQZmkILuOeXP2xO7dmcEfP7v35Wr6A-yfyH_9IaLAgdU93Sb7Jh5UrJpDsN9L9fboswdnO8i2M_yxXPRlQCWog-3Mn5xHILwtPEn-VZEkLFHmbuoGMKyAQTq4OKge_sMGI-RRyCFHXhY0Al4H3yXBA5C3sOFaT7ilT4ZV5Bl-T2pAvn2PpEkaPKekU9zOiPsC4hehn0jkERCXi8XzpUI6R1PhgN0RBiTVW"/>
                      <span className="absolute -bottom-1 -right-1 bg-gold text-black text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">1</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-gold transition-colors">@davinci_x</span>
                  </div>
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10">
                      <img alt="User" className="w-full h-full rounded-full border-2 border-slate-400 p-0.5 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtOWDln5ShFT9XWqb6rL2eLXb6u4yVBe9V10lmzfM2zVDevmLNZq96PqzvEFXMqwFB_2JUAvF60iswDIztqFnILQaQSFw0ievoGVB1S__LqsrFZ1wY87SYSWbNww1TFB6cYSZMkLBmwXN6vwt4yBk6gXbA3fmOI9f_iebjHNe0B1Vi64G1pPxRG6pLed6lstuIcliWamnvoODKaVj6goLVCA2_GL4vUCElQaPVZl_Dm7QJ5_eYu0zBwiIWRK-9_ksikw-g4Su5GPjv"/>
                      <span className="absolute -bottom-1 -right-1 bg-slate-400 text-black text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">2</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">@marcus_v</span>
                  </div>
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10">
                      <img alt="User" className="w-full h-full rounded-full border-2 border-[#CD7F32] p-0.5 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI9dOvHC1DnBVdJtTreKWHiwGGu-ZW03f8UoyMrS1lc_RWX4i2i6r7M3ulqf9bnlBNuHzlhejbkuJfGko9IoxrBH3YNQ1nmwhJIELsFbfhkgDGG3uisQNYISz1pir0lpzmSTAfd3dCDlduWnwsp3pWO9SmPQq5PlMUzbVt2Aw5VwpzlzM38EfGmgpsAg1huqcXjw6toZH49WySYeHwbqS6yDv9a5oO7AD82xfKAYBNyM3DydDgykO_sH3rQURInCbj2PJhKXBt3wr3"/>
                      <span className="absolute -bottom-1 -right-1 bg-[#CD7F32] text-black text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">3</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">@mesh_god</span>
                  </div>
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10">
                      <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center text-[10px] font-black">VX</div>
                      <span className="absolute -bottom-1 -right-1 bg-white/20 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">4</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">@voxel_x</span>
                  </div>
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10">
                      <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center text-[10px] font-black">RK</div>
                      <span className="absolute -bottom-1 -right-1 bg-white/20 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">5</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">@render_king</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-surface-dark rounded-2xl border border-white/5">
                <h4 className="font-black text-xs uppercase tracking-widest text-gold mb-4 italic">Arena Stats</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-[10px] font-black uppercase text-slate-500">Total Entries</span>
                    <span className="text-sm font-black italic">12,483</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-[10px] font-black uppercase text-slate-500">Active Creators</span>
                    <span className="text-sm font-black italic">2,109</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-slate-500">Prize Pool</span>
                    <span className="text-sm font-black text-gold italic">$15,000</span>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest transition-all">
                  Rules of Engagement
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Link to="/upload">
        <button className="fixed bottom-8 right-8 w-16 h-16 bg-primary hover:bg-blue-600 rounded-full shadow-[0_0_30px_rgba(19,91,236,0.4)] flex items-center justify-center text-white z-50 transition-all hover:scale-110 active:scale-95">
          <span className="material-icons text-3xl">add</span>
        </button>
      </Link>
    </div>
  );
};

export default CategoryFeed;
