import React from 'react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen font-display">
      <header className="sticky top-0 z-50 bg-nav-bg border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8 shrink-0">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-background-dark font-black text-2xl">pest_control</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-black text-xl tracking-tighter">GOAT</span>
              <span className="text-primary font-bold text-[10px] tracking-[0.2em]">THE ARENA</span>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/discovery" className="nav-link text-white">Discover</Link>
            <Link to="/discovery" className="nav-link">Leaderboards</Link>
          </nav>
        </div>
        <div className="flex-1 max-w-2xl mx-12">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            <input className="w-full bg-white/5 border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all text-white placeholder:text-slate-500" placeholder="Search creators, works, or arenas..." type="text"/>
          </div>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          <Link to="/upload">
            <button className="bg-brand-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all">
              UPLOAD WORK
            </button>
          </Link>
          <button className="relative text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-2xl">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-nav-bg"></span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 cursor-pointer hover:border-primary transition-colors">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjXkzX_vvsOxgMHySEZJGqkA45wlRM5mjfuZ0jbx_3yyNZVmy68m15Cdcaqoks46IyGhk15I48EPcJ-ywCBdN4y94WRkvga3XSj2YepsWg8s_rN2U3wQbmHB_kmH1NLJVZs24R4MwI20ZXBzICfqfvtOOjbt3Pz1loul8ivsxNCl6hr0BgYnAHIDiNfEY0ZMBf7O5bpDzMbckms1CJtRO1jQf-Sc3qi3tm0Sqs9aI9Vz5GrTb-lueBPwMFFs1EmG-y1QIF7Ap_r-4h"/>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto pb-20">
        <section className="relative px-4 mt-4">
          <div className="relative h-[400px] w-full overflow-hidden rounded-lg group">
            <img alt="Cover Art" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq1XD6hsA6PVYq3eneelezdyQA5zH7Al_O9-G3FXkRydMnh8z-pu06Ar823dV32sV84ksDUhttw_rUvmoegmbY0vGul-z8pBDNAhE7oaCNIl4faKoYAjPX6gxA-KkezXWSDLPKQ2bNYQ941_KoqtYLVHz0TFqQTtmIUoiVre1TTA0Sya9ndF6pJt95t14EudrDaiLoZugiInmLS_gaXDNg83PK9yCt6cIKdvJOlqe4qX4WUYPJq7sd2Hev8tVl3ONe-AMf9vSKF6B3"/>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute top-8 right-8 bg-primary text-background-dark px-6 py-2 rounded-full font-bold text-lg shadow-xl flex items-center gap-2">
              <span className="material-icons">emoji_events</span>
              #1 IN DIGITAL ART
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-end gap-6 px-12 -mt-24 relative z-10">
            <div className="relative">
              <div className="w-48 h-48 rounded-full border-8 border-background-dark overflow-hidden bg-background-dark shadow-2xl">
                <img alt="Artist Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjXkzX_vvsOxgMHySEZJGqkA45wlRM5mjfuZ0jbx_3yyNZVmy68m15Cdcaqoks46IyGhk15I48EPcJ-ywCBdN4y94WRkvga3XSj2YepsWg8s_rN2U3wQbmHB_kmH1NLJVZs24R4MwI20ZXBzICfqfvtOOjbt3Pz1loul8ivsxNCl6hr0BgYnAHIDiNfEY0ZMBf7O5bpDzMbckms1CJtRO1jQf-Sc3qi3tm0Sqs9aI9Vz5GrTb-lueBPwMFFs1EmG-y1QIF7Ap_r-4h"/>
              </div>
              <div className="absolute bottom-2 right-2 h-8 w-8 bg-primary rounded-full border-4 border-background-dark flex items-center justify-center">
                <span className="material-icons text-background-dark text-xs">verified</span>
              </div>
            </div>
            <div className="flex-1 pb-4">
              <h1 className="text-6xl font-black uppercase tracking-tighter text-white">THE GOAT</h1>
              <p className="text-primary/80 font-medium tracking-[0.2em] mb-4">CYBERPUNK VISIONARY / 3D SCULPTOR</p>
              <div className="flex gap-4">
                <button className="bg-primary text-background-dark px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
                  <span className="material-icons">person_add</span> Follow
                </button>
                <button className="bg-primary/20 text-primary border border-primary/30 px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-primary/30 transition-colors">
                  Message
                </button>
              </div>
            </div>
            <div className="pb-4 text-right hidden lg:block">
              <div className="text-xs uppercase tracking-[0.3em] text-primary/60 font-bold mb-1">GOAT Score</div>
              <div className="text-7xl font-black text-primary leading-none">99.8</div>
            </div>
          </div>
        </section>

        <section className="mt-12 px-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Total Likes</span>
              <span className="text-4xl font-bold text-white">1.2M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Followers</span>
              <span className="text-4xl font-bold text-white">450K</span>
            </div>
            <div className="flex flex-col border-primary/10">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Global Rank</span>
              <span className="text-4xl font-bold text-white">#3</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Appreciations</span>
              <span className="text-4xl font-bold text-white">89K</span>
            </div>
          </div>
        </section>

        <section className="mt-12 px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold uppercase tracking-widest flex items-center gap-3">
                <span className="w-8 h-1 bg-primary inline-block"></span>
                Uploaded Works
              </h2>
              <div className="flex gap-4">
                <span className="text-primary cursor-pointer hover:underline underline-offset-8 decoration-2">Latest</span>
                <span className="text-slate-500 cursor-pointer hover:text-white transition-colors">Popular</span>
              </div>
            </div>
            <div className="masonry-grid">
              <div className="masonry-item group relative overflow-hidden rounded-lg bg-background-dark border border-white/10">
                <img alt="Work 1" className="w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3uv03BA_M-Fy7mrqnEi7CPYWMLwIjKR4aCIwlaBDLkbpuejpskePw2GgrCKJNq6CGBFUb9Q2Ihzm1-kqx3WCfluYsB7UXG69zgseJ5_Ab2HyVZBdj18P10DCXIQ9uTaIkODhszZMCY5FF1LNc9Iq6x_Inm09TYHReuHe-mpOlX2n4A4yoCVnkeP4ChqmooEs90VSfLvGnMsW7SoFIgjOaT_IOkm0mHdFo0SdbVYXct-OCZPiUWcUcjPZgfSdPYR8YfOJhYLZPFWRV"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white">NEO-TOKYO 2088</h3>
                  <div className="flex items-center gap-4 text-primary text-sm mt-2">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">thumb_up</span> 12.4k</span>
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 45k</span>
                  </div>
                </div>
              </div>
              <div className="masonry-item group relative overflow-hidden rounded-lg bg-background-dark border border-white/10">
                <img alt="Work 2" className="w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB07JLIenrnCACGFdkmIJ7eQp75FuK8VaLf7JNx3hVOJFhiqcidx5FZai6xMJ3yKF5C8a4q1vscNQEPIRGYHGvfh-Zo8uDLMCO07HV5q9inryi1Wiub0HVirq7hJRVf08Pdb8Xn0_epmlGIdHhlbevE_Cnj0wOMcj5vmexEzzVBrfNQcbVomeOn9KHJVWKnV1tLhv8YrTe5xiB6LlLZSCSCYwMRDgBRA4ztJvtqCDbIncTvs3Hc0908lg627SHMXZYI26qcDwr6p5SV"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white">LIQUID CHAOS</h3>
                  <div className="flex items-center gap-4 text-primary text-sm mt-2">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">thumb_up</span> 8.9k</span>
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 22k</span>
                  </div>
                </div>
              </div>
              <div className="masonry-item group relative overflow-hidden rounded-lg bg-background-dark border border-white/10">
                <img alt="Work 3" className="w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYy5h3QCdEjXKWTx1DamsFVjcuvZUHnhVNdJ2Z4e757BuUQWAlE4Yovh0uY6unt8cCYlqFLoJhdVdgqCODftxkzbyVGHd0ZCTHdjvkEdawK1791hnZ1mhw6zSEAXVxMCbvN4A71KyTAo0zp9OLlUXKnNrplQau237MuVJUAxeLF3sCZ-1UuU9p0Ei_yshgHELvMwZ3ULfu1oGWNSHABOxvkvP1NqFt3J7IJ2BCiIvJMN5MTPqeYIWekKGb8lNs0pFw3SycXgGqf2e-"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white">MINIMAL VOID</h3>
                  <div className="flex items-center gap-4 text-primary text-sm mt-2">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">thumb_up</span> 15.2k</span>
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 88k</span>
                  </div>
                </div>
              </div>
              <div className="masonry-item group relative overflow-hidden rounded-lg bg-background-dark border border-white/10">
                <img alt="Work 4" className="w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwttoltJ4Fj1pO_N0YLiaUy2LI4mBI5PFA4eYkoYsoGLxpJ1-qRdXLy_W1YvyipDGikHeT3aVYKfNotVaWDyfkiI37zlR_sLeZGVeLFl6yk5c8mlmRuLUnhlKPNzovQLJPr_ljxQyuodU9WlJQcoHYkpFxyqTrXuEnOxFuZJSK1FWLyNY1Y62b3BxLH8cXeFltfxZeAb9jTxcjVBZR2m2tA9a2gGZ89IxrRLJqeD8ccM7cDsqrJk89amtw7HxMTo9nVXOWzh7Khed5"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white">ORB OF LIGHT</h3>
                  <div className="flex items-center gap-4 text-primary text-sm mt-2">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">thumb_up</span> 21k</span>
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 120k</span>
                  </div>
                </div>
              </div>
              <div className="masonry-item group relative overflow-hidden rounded-lg bg-background-dark border border-white/10">
                <img alt="Work 5" className="w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUjJnZvaqxJmuBn83l3PFzrfcWIC-cQisd3R_uvXjP-UQfuYo7D98MSQ0TTLATQcOLVL4HtdrbZDFABGbubVJlGBcBfDOn87WaZG1N_o1sT97qRAi7ijfiQdzmBcaJVs3vCKslcuVeGYnKESROryMjFHA-vmWn8UwmPqbSrL2y-gBGbRh--7H4_3FERxdD4rbRwgpbvCrUHNt_3V9jDDPBkTpuDx4HAIoRRfqS0BorsXenNp7RGvogTWhB3cnRnu8UMoc_Vzdxv0RB"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white">DATASTREAM</h3>
                  <div className="flex items-center gap-4 text-primary text-sm mt-2">
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">thumb_up</span> 5.1k</span>
                    <span className="flex items-center gap-1"><span className="material-icons text-sm">visibility</span> 18k</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-nav-bg border border-white/10 rounded-xl overflow-hidden sticky top-28">
              <div className="bg-white/5 p-6 border-b border-white/10">
                <h3 className="text-xl font-black uppercase tracking-widest text-primary flex items-center justify-between">
                  Den Rankings
                  <span className="material-icons">leaderboard</span>
                </h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-background-dark font-black text-xl shadow-lg shadow-primary/20">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors uppercase tracking-wider">3D Art</h4>
                      <p className="text-xs text-slate-500">Global Category</p>
                    </div>
                  </div>
                  <span className="material-icons text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
                </div>
                <div className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-2 border-primary text-primary flex items-center justify-center font-black text-xl">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors uppercase tracking-wider">Illustration</h4>
                      <p className="text-xs text-slate-500">Stylized & Concept</p>
                    </div>
                  </div>
                  <span className="material-icons text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
                </div>
                <div className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-2 border-primary/40 text-primary/40 flex items-center justify-center font-black text-xl">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors uppercase tracking-wider">UI Design</h4>
                      <p className="text-xs text-slate-500">Dark Mode Interfaces</p>
                    </div>
                  </div>
                  <span className="material-icons text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10">
                  <button className="w-full py-4 border-2 border-dashed border-white/10 rounded-xl text-slate-500 font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                    <span className="material-icons">add_circle_outline</span>
                    Join Motion Den
                  </button>
                </div>
              </div>
              <Link to="/discovery" className="block w-full bg-primary text-background-dark text-center py-4 font-black uppercase tracking-[0.2em] hover:brightness-110 transition-all">
                View Leaderboard
              </Link>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-xl p-6">
              <h3 className="text-xs font-bold text-primary tracking-[0.3em] uppercase mb-4">Latest Achievement</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="material-icons text-primary text-3xl">auto_awesome</span>
                </div>
                <div>
                  <p className="text-white font-bold uppercase tracking-tight">Rising Legend</p>
                  <p className="text-sm text-slate-400">Maintained Top 5 for 30 days straight.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-white/10 py-12 px-8 bg-nav-bg text-center">
        <div className="flex items-center justify-center gap-3 opacity-20 pointer-events-none select-none mb-4 grayscale">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-background-dark font-black text-2xl">pest_control</span>
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="text-white font-black text-xl tracking-tighter">GOAT</span>
            <span className="text-white font-bold text-[10px] tracking-[0.2em]">THE ARENA</span>
          </div>
        </div>
        <p className="text-slate-500 text-sm tracking-widest uppercase italic font-black">Greatest Of All Time</p>
        <p className="text-slate-600 mt-2 text-xs tracking-widest uppercase">The Arena for Creators. Built for Glory.</p>
      </footer>
    </div>
  );
};

export default Profile;
