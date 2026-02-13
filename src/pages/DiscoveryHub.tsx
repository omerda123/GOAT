import React from 'react';
import { Link } from 'react-router-dom';

const DiscoveryHub: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-primary-blue/20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div className="w-12 h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded flex items-center justify-center rotate-[-12deg] group-hover:rotate-0 transition-transform duration-300 distressed-bg shadow-[4px_4px_0px_#135bec]">
                  <span className="material-symbols-outlined font-black text-4xl">pets</span>
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="goat-text text-3xl tracking-tighter text-slate-900 dark:text-white">GOAT</span>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary-blue">Simulator</span>
              </div>
            </Link>
            <nav className="hidden lg:flex items-center gap-8 text-xs font-black uppercase tracking-widest">
              <Link to="/discovery" className="text-slate-500 dark:text-slate-400 hover:text-primary-blue transition-colors py-2">Discover</Link>
              <Link to="/discovery" className="text-primary-blue border-b-4 border-primary-blue py-2">Leaderboards</Link>
              <Link to="/discovery" className="text-slate-500 dark:text-slate-400 hover:text-primary-blue transition-colors py-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-lg">search</span> Search
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6">
              <Link to="/upload">
                <button className="bg-primary-blue text-white px-6 py-2.5 rounded-lg font-black text-xs uppercase tracking-widest shadow-lg shadow-primary-blue/30 hover:scale-105 transition-all active:scale-95 distressed-bg">
                  Upload Work
                </button>
              </Link>
              <div className="flex items-center gap-4 border-l border-slate-200 dark:border-slate-800 pl-6">
                <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:text-primary-blue transition-colors">
                  <span className="material-symbols-outlined text-2xl">notifications</span>
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background-dark"></span>
                </button>
                <Link to="/profile" className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg border-2 border-primary-blue rotate-[-3deg] group-hover:rotate-0 transition-transform overflow-hidden">
                    <img className="w-full h-full object-cover" data-alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKz24Sf3e9wYs26-cveaGVXZSa2Sdgy3pQHC64o9A5GpG3ZdsLII3tf8jspXQeaYaxxkkcidKe4rxRBf2U9-ZDPpa3pcozdXTEQlVNBmXKTMOsyygQE_XvQ7Yi3hLQGz8oGTJ3fhHRorhTItumA7dmBfxS9a2jtpxGLZvjBBHlrsbfTitiHTe-MpdtrDFRBHxluuDkIBTB_7P585a_oCBRtLeKBQaycub3BfulOkn4OkHUe-gUNPKD-OUpvLtoW5v-vccGPs04j-Hl"/>
                  </div>
                  <span className="hidden xl:block text-[10px] font-black uppercase tracking-tighter text-slate-500 dark:text-slate-400">Profiles</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-primary-blue mb-3">
              <div className="bg-primary-blue/10 p-2 rounded-lg distressed-bg">
                <span className="material-symbols-outlined text-3xl font-black">trophy</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black tracking-widest uppercase text-[10px] leading-none mb-1">Category Hub</span>
                <span className="font-bold tracking-widest uppercase text-xs opacity-60">Pick your arena</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight goat-text italic dark:text-white text-slate-900">Digital Illustration</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Select a category to see the top contenders competing for the crown.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-200 dark:bg-primary-blue/10 p-1 rounded-xl flex">
              <button className="px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest bg-white dark:bg-primary-blue text-primary-blue dark:text-white shadow-sm">Hot Categories</button>
              <button className="px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">All Spheres</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16 h-[400px]">
          <Link to="/category" className="md:col-span-1 group relative rounded-xl overflow-hidden border-4 border-primary-blue shadow-2xl shadow-primary-blue/30 cursor-pointer block">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Digital Illustration background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMRnfsUFUkjUA8GOPLj3LDg0PaIjA4819ogRRU9oALKBT5PEAlhM0ByaOSo_o4igdoADpfJBFEFN-RsfyUIOJUXLkWf0HkuEx2fMiDn2dKYlhnu2ja57tAB8pHQbksAQw2JZPmAfv4QnD3qIz_IljJDLvOf3lzW13md0Uekx69bvtvFVx849-iVZ9nodzu_ESVPIWYbJnaTpVsDSQXaZ5GmXPmYmoWIP1kGqq7etmiu2Ei1Lkad1MfXZjrpYRXiYIv96H78Pyyan5l"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 z-10">
              <div className="w-12 h-12 bg-primary-blue flex items-center justify-center rounded-xl shadow-xl distressed-bg">
                <span className="material-symbols-outlined text-white text-3xl font-black">brush</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 z-10">
              <h3 className="font-black text-white text-xl leading-tight goat-text">Digital Illustration</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] font-black uppercase bg-primary-blue text-white px-2 py-0.5 rounded">Active</span>
                <span className="text-[10px] font-bold text-slate-300 uppercase">1.2k Artists</span>
              </div>
            </div>
          </Link>
          <div className="md:col-span-1 group relative rounded-xl overflow-hidden border border-slate-700/50 cursor-pointer hover:border-primary-blue/50 transition-colors">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" data-alt="3D Sculpting background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwaAfctgF_jDMFNADYYAJFURAs6rK7JkGBvqzP3J41J6QmfkELXAL3LmoAtmaCQVfYRd2fi3PuKUwyIoEvs6_kO23fsFQ0xxaRz01o2CgxOfFoNVM9JgF6v2giS4e3KhpHeD2POqTrhI-TK_lQ-sI0OhL62-mVhvKYcVuUT0mVqhPhcMSXJS39IqOS6XFxuBE3rJerEir-t7FGpZrvAl3xSlXhuAKyN2wtrg2HOVlNzrl24UO7FjbrrKQxax3LwPp1V2nUS6J9TqM5"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 z-10">
              <div className="w-12 h-12 bg-slate-800/80 backdrop-blur-md flex items-center justify-center rounded-lg border border-white/20">
                <span className="material-symbols-outlined text-white text-2xl font-bold">view_in_ar</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 z-10">
              <h3 className="font-bold text-white text-lg leading-tight uppercase tracking-tighter">3D Sculpting</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">840 Artists</p>
            </div>
          </div>
          <div className="md:col-span-1 group relative rounded-xl overflow-hidden border border-slate-700/50 cursor-pointer hover:border-primary-blue/50 transition-colors">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" data-alt="Photography background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBflTC_iz1M6E_WxErjFUQmatT1GmgWsHs3xnV5hrzmrOII0T1nqG_pzOsPOqjuglzwVwVU7m0IoOrKTobGWz_jCal-t-4YWWQ_7fTNp5FYmJPvPN7fWoz1et5RGLPtQvxu2kNzpybpCCRCSAbo5LbzZ-uHPnQK0EPtnuf3XyVp225aJ2ED_MbZtBsF3VpcQBewCciP5D6YPxY3nYGiweiiGiGlj9zfFBKhal_ISMtPR8sP0eE8kvWUqku9fR4-QKtSS2chOX6M-zga"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 z-10">
              <div className="w-12 h-12 bg-slate-800/80 backdrop-blur-md flex items-center justify-center rounded-lg border border-white/20">
                <span className="material-symbols-outlined text-white text-2xl font-bold">photo_camera</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 z-10">
              <h3 className="font-bold text-white text-lg leading-tight uppercase tracking-tighter">Photography</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">2.1k Artists</p>
            </div>
          </div>
          <div className="md:col-span-1 group relative rounded-xl overflow-hidden border border-slate-700/50 cursor-pointer hover:border-primary-blue/50 transition-colors">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" data-alt="UI UX background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDB0r225mbAeMCZzpFqDy3RwDvCTNiAUGTACiY5TkNkNrbCZW1Zeo436l5X-NLKSEcwWL-R8WHSLxZFl5PkTBnVwKoYC_yGwBXMIOJc6HcvLlQxJAXrJPq9XulPWe-m9ZCaWGZA3OX5s-gLV-hoxBOXGaKdTmnuPKOOccqB4uzALk7sgMiktthh78B_zTtFoqeSF3PXiocF8tS-Z7Qxmd3at8AM3IA-4uLoRGyRDgyyKhyvMBM_ZXlTuQraQ59G-0Uejc-Uy0DHSHE"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 z-10">
              <div className="w-12 h-12 bg-slate-800/80 backdrop-blur-md flex items-center justify-center rounded-lg border border-white/20">
                <span className="material-symbols-outlined text-white text-2xl font-bold">web</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 z-10">
              <h3 className="font-bold text-white text-lg leading-tight uppercase tracking-tighter">UI/UX Design</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">1.5k Artists</p>
            </div>
          </div>
          <div className="md:col-span-1 group relative rounded-xl overflow-hidden border border-slate-700/50 cursor-pointer hover:border-primary-blue/50 transition-colors">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" data-alt="Motion Graphics background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz5JJZ08RvsVs9MCnKnAYbaRDRVv3utGVLqRjG3ixBfWLTRkxWFK0yBDQe815Brxvzs8dOTL1FupiD7uHYlRP8r1NJwFzH78lDLinphocEGWO_rBd4Rsqfm2juPuH_WewvO8kAO-nC1hb1ZbYe0FMKWNGiGZMlkjvEM0XQzTYFz5idsvJ1vW6qgtSEduhxsPMgQuq1EwvnQ1DBefhV3V60T24r2Zv44Exkrq6tVJm91QuK8p9dEuRTI1AJdwo4n2fselC5GeMZPIdY"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
            </div>
            <div className="absolute top-4 left-4 z-10">
              <div className="w-12 h-12 bg-slate-800/80 backdrop-blur-md flex items-center justify-center rounded-lg border border-white/20">
                <span className="material-symbols-outlined text-white text-2xl font-bold">movie</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 z-10">
              <h3 className="font-bold text-white text-lg leading-tight uppercase tracking-tighter">Motion Graphics</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">530 Artists</p>
            </div>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black flex items-center gap-3 goat-text italic dark:text-white">
              <span className="material-symbols-outlined text-primary-blue text-3xl font-black not-italic">emoji_events</span>
              The Contenders
            </h2>
            <span className="text-xs font-black text-slate-500 bg-slate-200 dark:bg-slate-800 dark:text-slate-400 px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-300 dark:border-slate-700">Digital Illustration Leaderboard</span>
          </div>
          <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl distressed-bg">
            <table className="w-full text-left">
              <thead className="bg-slate-100 dark:bg-primary-blue/5 text-slate-500 dark:text-slate-400 uppercase text-[10px] font-black tracking-[0.2em] border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Artist</th>
                  <th className="px-6 py-4 hidden md:table-cell">Badge</th>
                  <th className="px-6 py-4">GOAT Score</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-primary-blue/5 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-black italic text-primary-blue distressed-bg">#01</span>
                      <span className="material-symbols-outlined text-yellow-500">workspace_premium</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 border-primary-blue rotate-3">
                        <img className="w-full h-full object-cover" data-alt="Artist avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAReSHDABtbteKBGE8w7vSBe25U_sGXp6lMw2nZNNYFEzDMXidGN9fFnR_aHfqyt7fP7Wn1qmsQpFwvS1llnkImfOmi5Gb7Enp-qDM-Q01B3VjDBTeO5Ra03_c6szGiA1D-RaC1udtpdcERfOS4dMLphgc4g7NxjpArO8yqlzYHCXsxxqD7dw5ais2FDIjnGfAMkNPiH9q-8rA2cbVziqKBu3sqb09vy6Yqr745wCgZWnQynrzS0W_2NHfAUIWPsCBci-0PeSN25l30"/>
                      </div>
                      <div>
                        <p className="font-bold">Alex Rivera</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">@arivera_concept</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 hidden md:table-cell">
                    <div className="inline-flex items-center gap-1 bg-primary-blue/10 text-primary-blue px-3 py-1 rounded-full text-[10px] font-black uppercase distressed-bg">
                      <span className="material-symbols-outlined text-xs">auto_awesome</span>
                      Elite GOAT
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-black text-2xl italic text-slate-900 dark:text-white">9,842</span>
                      <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div className="bg-primary-blue h-full w-[98%]"></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="bg-primary-blue text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all hover:scale-105 distressed-bg">View Profile</button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-primary-blue/5 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black italic text-slate-400 dark:text-slate-600">#02</span>
                      <span className="material-symbols-outlined text-slate-300">workspace_premium</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 border-slate-200 dark:border-slate-800 -rotate-2">
                        <img className="w-full h-full object-cover" data-alt="Artist avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANlbkTUcvvZd-VdIM7T9YxJb4XMaFT5zCpS948_DySo_7vPQdczv2tCs4howbpK5MtVo2YQ6gzZJWk0qlQzVIYI7mgap8QgJVmGwIBvNxqdJRMNt6a_jm0oE7Q_PdE9rkGi9_Ak0u3n4DEN46nSC4H6aZD9CoSfNeYd6RnayR2p75FNGWHaJzkZYaVlGu9ius01roSVYaPWTBJXkxkS3pSMUwm1WVj0KJ85I_DoB43PSDksbY9DsYgZGKgZrebx5Bh4gX_K0smau34"/>
                      </div>
                      <div>
                        <p className="font-bold">Sarah Chen</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">@chen_cyber</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 hidden md:table-cell">
                    <div className="inline-flex items-center gap-1 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                      <span className="material-symbols-outlined text-xs">bolt</span>
                      Contender
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-black text-2xl italic text-slate-900 dark:text-white">8,915</span>
                      <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div className="bg-primary-blue h-full w-[85%]"></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-primary-blue hover:text-white transition-all">View Profile</button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-primary-blue/5 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black italic text-slate-400 dark:text-slate-600">#03</span>
                      <span className="material-symbols-outlined text-amber-600">workspace_premium</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 border-slate-200 dark:border-slate-800 rotate-1">
                        <img className="w-full h-full object-cover" data-alt="Artist avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDyfuUU9tg1nGTFxyn32wTaCmFM-W8D5T3VhyKUItvNH1gmPfsgcrSasRdT15A2UApffRzb23vbrT1wGzxddXTX7KD-SL8Ke4k5XilYKqk5LIOJ1vj6NO2ckNqdD93sFf6oD1xVb2UcODvIuEtDxCgsOE6kQkFII1uEnOtN-NcN4KW6mQnniJqUrpsr92Sp2haCo_mTUqdw64BNKzzFNrV81zZOu8ujJR2RaFzsPIpCc6PmnBenycQ2dc-YEdpmaTNQzz6pRufijHN"/>
                      </div>
                      <div>
                        <p className="font-bold">Marcus Thorne</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">@thorne_env</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 hidden md:table-cell">
                    <div className="inline-flex items-center gap-1 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                      <span className="material-symbols-outlined text-xs">trending_up</span>
                      Rising
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-black text-2xl italic text-slate-900 dark:text-white">8,204</span>
                      <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div className="bg-primary-blue h-full w-[78%]"></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-primary-blue hover:text-white transition-all">View Profile</button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-t border-slate-200 dark:border-slate-800 text-center">
              <button className="text-primary-blue text-xs font-black uppercase tracking-[0.3em] hover:underline flex items-center justify-center gap-2 mx-auto">
                Load More Contenders
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="w-8 h-8 bg-slate-500 dark:bg-white text-white dark:text-slate-900 rounded flex items-center justify-center rotate-[-8deg] distressed-bg">
              <span className="material-symbols-outlined text-xl font-black">pets</span>
            </div>
            <span className="goat-text text-xl tracking-tighter text-slate-500 dark:text-white">GOAT</span>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            <a className="hover:text-primary-blue transition-colors" href="#">Guidelines</a>
            <a className="hover:text-primary-blue transition-colors" href="#">Press Kit</a>
            <a className="hover:text-primary-blue transition-colors" href="#">Support</a>
            <a className="hover:text-primary-blue transition-colors" href="#">Privacy</a>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">© 2024 GOAT SIMULATOR PLATFORM. BE THE GOAT.</p>
        </div>
      </footer>
    </div>
  );
};

export default DiscoveryHub;
