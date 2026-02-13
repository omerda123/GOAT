import React from 'react';
import { Link } from 'react-router-dom';

const MainFeed: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-full h-full text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.5)] transform -rotate-12 group-hover:rotate-0 transition-transform duration-300" viewBox="0 0 100 100">
                  <path className="opacity-20" d="M50 10 L60 35 L85 30 L70 50 L85 70 L60 65 L50 90 L40 65 L15 70 L30 50 L15 30 L40 35 Z" fill="currentColor"></path>
                  <path d="M30 40 C30 40 20 20 50 15 C80 20 70 40 70 40 M35 45 L30 60 L45 55 M65 45 L70 60 L55 55 M40 75 Q50 85 60 75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"></path>
                  <path d="M32 38 Q10 25 15 10 M68 38 Q90 25 85 10" fill="none" stroke="currentColor" strokeWidth="3"></path>
                  <path className="animate-pulse" d="M45 48 Q48 45 50 48 T55 48" fill="none" stroke="currentColor" strokeWidth="1"></path>
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full border-2 border-background-dark animate-bounce"></div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-stencil text-3xl font-bold gold-text-gradient logo-distress tracking-tighter italic">GOAT</span>
                <span className="text-[10px] font-black tracking-[0.3em] text-gold/60 uppercase ml-1">The Arena</span>
              </div>
            </Link>
            <div className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wide ml-4">
              <Link to="/discovery" className="text-primary border-b-2 border-primary pb-1">Discover</Link>
              <Link to="/discovery" className="text-slate-400 hover:text-white transition-colors">Leaderboards</Link>
              <Link to="/category" className="text-slate-400 hover:text-white transition-colors">Categories</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group hidden md:block">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                <span className="material-icons text-xl">search</span>
              </span>
              <input className="bg-surface-dark border-none rounded-full pl-10 pr-4 py-2 w-64 text-sm focus:ring-2 focus:ring-primary transition-all text-slate-100 placeholder-slate-500" placeholder="Search the arena..." type="text" />
            </div>
            <Link to="/upload">
              <button className="bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
                <span className="material-icons text-lg">cloud_upload</span>
                UPLOAD WORK
              </button>
            </Link>
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <div className="relative">
                <span className="material-icons text-slate-400 hover:text-white cursor-pointer">notifications</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-background-dark"></span>
              </div>
              <Link to="/profile">
                <div className="w-10 h-10 rounded-full border-2 border-primary/50 overflow-hidden cursor-pointer">
                  <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtOWDln5ShFT9XWqb6rL2eLXb6u4yVBe9V10lmzfM2zVDevmLNZq96PqzvEFXMqwFB_2JUAvF60iswDIztqFnILQaQSFw0ievoGVB1S__LqsrFZ1wY87SYSWbNww1TFB6cYSZMkLBmwXN6vwt4yBk6gXbA3fmOI9f_iebjHNe0B1Vi64G1pPxRG6pLed6lstuIcliWamnvoODKaVj6goLVCA2_GL4vUCElQaPVZl_Dm7QJ5_eYu0zBwiIWRK-9_ksikw-g4Su5GPjv" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-12 px-6 max-w-[1600px] mx-auto grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9 space-y-12">
          <section>
            <h1 className="text-4xl font-extrabold tracking-tight">Welcome back, <span className="gold-text-gradient">Alex</span>.</h1>
            <p className="text-slate-400 mt-2 text-lg">The arena awaits your next masterpiece. You are currently ranked <span className="text-white font-bold">#42</span> in UI Design.</p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="material-icons text-gold">workspace_premium</span>
                <h2 className="text-xl font-bold uppercase tracking-widest">Trending GOATs</h2>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-full bg-surface-dark flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <span className="material-icons text-sm text-white">chevron_left</span>
                </button>
                <button className="w-8 h-8 rounded-full bg-surface-dark flex items-center justify-center hover:bg-primary/20 transition-colors">
                  <span className="material-icons text-sm text-white">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
              <div className="min-w-[400px] h-[220px] relative rounded-xl overflow-hidden group">
                <img alt="3D digital art" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg8h_G25uhJmFItF582aD6DyxD7W4h7bW-qtbgW4TQS-ho4oibrrYhyaIeGJqM9N76CfkuW6eVGJic1_Phnw_oDsl4lOD0Fskh7biI8Y2uAdnDdWLGoYoXdsEhAM5SQs67BdWY4KVOhgrCzz0LWMN0Zf9fbh_19-HtVwKyx1yn7Qc8LCGrKcdI5hJzcP9X1ABKJCAStjd0AA2-X7OVxw-tGPVsKrPL1sR-zlWnCcCFyrySs4XBfvrX6Oohkb64FUvFTGr8pGf0gVti" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-gold px-3 py-1 rounded text-[10px] font-black text-black tracking-tighter">ALL-TIME WINNER</div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">Marcus Vane</h3>
                  <p className="text-slate-300 text-sm">Legendary 3D Modeler • 12 Wins</p>
                </div>
              </div>
              <div className="min-w-[400px] h-[220px] relative rounded-xl overflow-hidden group">
                <img alt="Brand identity" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBctP7XHkWrM6Mksoy8YGOUn6VJ9SLYl5Av8pk3GLCfSmzay94hvZRy3tQvqX-VyFHmcD0R-Dv5Vkq9EJ_R1M-uRwADZ8KaKCbQlSCm_ffCnRRxYo8Qx4xbbZUNW1kM0OwqIHt1JA6w39uH9KXidcM3CSbe4eXBkhDgwYxGl2PFqakoNkbijlseIvF-eqQPWylsNoqurAczGITZGq9C9Q6ZijvSISVhGMIEixBo7edwMOQdFEoA3ckGx02hl5rpft0NA7LfB6NZMiJE" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">Elena Thorne</h3>
                  <p className="text-slate-300 text-sm">Branding Specialist • 8 Wins</p>
                </div>
              </div>
              <div className="min-w-[400px] h-[220px] relative rounded-xl overflow-hidden group">
                <img alt="Photography" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGESAby9XiCVGShqR7YHAtsAHoWTPivvMzifHVAhK-4mQFHy7stFlUfSxAmfFz535C8fe_Zw943UAW4MmHdUKtYhvtOLeoR46xmrM5yQU3JtTTPaI0WDOtWYLUTHGNla02BDoJG0yo5BzoS8fxNUzPLCKziXvQnGezrUEf7qq9G-M_h749nsufSb6JHyDxg3PmKriPXBXdqihZCdVB0KXhE2YJuDdqPY_dhvZud79oiOm75iV4mNEPr_bvWg-69wAnj_o660r_OUgV" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">Kaito Arasaka</h3>
                  <p className="text-slate-300 text-sm">Photography Master • 15 Wins</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Featured 3D Art</h2>
              <Link to="/category" className="text-primary text-sm font-semibold hover:underline">View All Category</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all">
                <div className="h-56 relative overflow-hidden">
                  <img alt="Futuristic architecture" className="w-full h-full object-cover group-hover:scale-105 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEXS_BD5cYdWkWwOcSpUq2G5a-BJjf32eD2bSZHieZv3SuOpt7z1H0pbOiqgfTARVDOVhdYPawzzLS57Ojl_tLrPOo48ez9F-OHX77gj0kFRGNLCFmChpZkuhFgmH_l84_MZKBIpX89D3HVEyjMLn_epnwDqNCzKqYUgmpzwqw_mysJZVYsJiMsuVaYFF8T_Tj3KRkTeBGU8DfyLlWJoNGIdrYhGMSoiyCycMlT6gtC7JcdJwoh5AtaTkM311MEfz_fpxvILPZrTMk" />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white">RANKED #3</div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg group-hover:text-primary transition-colors text-white">Neo Tokyo 2077</h4>
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold italic">GOAT 98.4</span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <img alt="Artist avatar" className="w-6 h-6 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKiWWVffX0KVIwgY7gI2ypYYPvZI0SLm3crV75U7api2kQZmkILuOeXP2xO7dmcEfP7v35Wr6A-yfyH_9IaLAgdU93Sb7Jh5UrJpDsN9L9fboswdnO8i2M_yxXPRlQCWog-3Mn5xHILwtPEn-VZEkLFHmbuoGMKyAQTq4OKge_sMGI-RRyCFHXhY0Al4H3yXBA5C3sOFaT7ilT4ZV5Bl-T2pAvn2PpEkaPKekU9zOiPsC4hehn0jkERCXi8XzpUI6R1PhgN0RBiTVW" />
                      <span className="text-xs text-slate-400">by @davinci_x</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 text-xs">
                      <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 1.2k</span>
                      <span className="flex items-center gap-1"><span className="material-icons text-sm text-gold">star</span> 243</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Latest in Photography</h2>
              <Link to="/category" className="text-primary text-sm font-semibold hover:underline">View All Category</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all">
                <div className="h-56 relative overflow-hidden">
                  <img alt="Mountain landscape" className="w-full h-full object-cover group-hover:scale-105 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt_2jRbW9NWo-C8W_TV5EhBb0k5UAzqgm3NjQnE6Q8a3dNTrcF6DJqMP8YFmnryB91vqPyNL2HUwHomR_q22PYCyreEBX2vfgf1ur_td1yQdioFgM3DBSyob4cIBIk0NzhdAbIydCy6Yu-zwKolbWSP2TYBYqdZZfFJ-dC9zw3wpzktSfdFzY8UQaTrHFI34_evQt6n5e_acOcpqnOTNwNFf_SgpLVkeO4tghN2hTB_k_5e4P84g8eOVICFUzbp8KFFKpEvIQiEvGs" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-lg group-hover:text-primary transition-colors mb-2 text-white">Silence of the Peak</h4>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <img alt="Photographer" className="w-6 h-6 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI9dOvHC1DnBVdJtTreKWHiwGGu-ZW03f8UoyMrS1lc_RWX4i2i6r7M3ulqf9bnlBNuHzlhejbkuJfGko9IoxrBH3YNQ1nmwhJIELsFbfhkgDGG3uisQNYISz1pir0lpzmSTAfd3dCDlduWnwsp3pWO9SmPQq5PlMUzbVt2Aw5VwpzlzM38EfGmgpsAg1huqcXjw6toZH49WySYeHwbqS6yDv9a5oO7AD82xfKAYBNyM3DydDgykO_sH3rQURInCbj2PJhKXBt3wr3" />
                      <span className="text-xs text-slate-400">by @lensman</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 text-xs">
                      <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 2.1k</span>
                      <span className="flex items-center gap-1"><span className="material-icons text-sm text-gold">star</span> 189</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="hidden lg:block lg:col-span-3 space-y-8">
          <div className="bg-surface-dark rounded-xl p-6 border border-white/5 sticky top-28">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-sm uppercase tracking-widest flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                Live Rankings
              </h3>
              <span className="text-[10px] text-slate-500 font-bold">REAL-TIME</span>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <span className="font-black text-2xl text-gold-muted group-hover:text-gold transition-colors">01</span>
                  <div>
                    <p className="text-sm font-bold text-white">Motion Graphics</p>
                    <p className="text-[10px] text-slate-500 uppercase">Leader: @vector_h</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-green-500 text-xs font-bold flex items-center justify-end">
                    <span className="material-icons text-xs">trending_up</span> +4
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <span className="font-black text-2xl text-slate-700 group-hover:text-white transition-colors">02</span>
                  <div>
                    <p className="text-sm font-bold text-white">3D Architecture</p>
                    <p className="text-[10px] text-slate-500 uppercase">Leader: @arch_wiz</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-green-500 text-xs font-bold flex items-center justify-end">
                    <span className="material-icons text-xs">trending_up</span> +2
                  </span>
                </div>
              </div>
            </div>
            <Link to="/discovery">
              <button className="w-full mt-10 border border-white/10 hover:border-primary/50 py-3 rounded-lg text-xs font-bold tracking-widest transition-all text-white">
                FULL LEADERBOARD
              </button>
            </Link>
          </div>
          <div className="bg-primary rounded-xl p-6 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-black text-xl mb-2 italic text-background-dark">ARENA CHALLENGE</h3>
              <p className="text-sm text-white/80 mb-6 font-medium">"Cyberpunk Interiors" ending in 12h 44m.</p>
              <button className="bg-white text-primary px-4 py-2 rounded font-bold text-xs hover:bg-slate-100 transition-colors">JOIN NOW</button>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-icons text-8xl text-background-dark">sports_esports</span>
            </div>
          </div>
        </div>
      </main>
      <Link to="/upload">
        <button className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-2xl flex items-center justify-center text-white z-50">
          <span className="material-icons">add</span>
        </button>
      </Link>
    </div>
  );
};

export default MainFeed;
