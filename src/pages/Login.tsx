import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="flex w-full h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Left Side: Cinematic Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-background-dark">
        <img
          alt="A powerful goat head with golden lighting and cinematic depth"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 scale-105"
          data-alt="A stylized goat with golden cinematic lighting"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzbD_QajmuzMkAknjhygjp3TYi2eDt9JTFxMAN0uu-6ij_C1rZoXcjpdNgckGVjUHcGXEp__HcEYadOjXsPRYUGg3QpNSH88cESlJS7ieYB_od_XzlBKNm97amRbWr9Mqc__WAm0a3QlzPLU3_KZFYjg-RlhmMiJro4G6FMjaZP4A0764bId1-wFSB4c6tSnEXmkMtHfq70RtJ-Jo1cei5OpK3AB1oadN1ySrrNycaN8wnhcVqAQcTVPIGOm_euWVtRxxZ7nqXJlf1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#221f10] via-[#221f10]/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-16 h-full w-full">
          <div className="mb-6">
            <span className="inline-block px-4 py-1 rounded-full border border-primary/50 text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 bg-primary/10 backdrop-blur-sm">
              Legendary Status
            </span>
            <h1 className="text-8xl font-bold text-white tracking-tighter leading-none mb-4">
              GOAT<span className="text-primary">.</span>
            </h1>
            <p className="text-2xl text-slate-300 font-light max-w-md border-l-2 border-primary pl-6">
              Claim your legacy in the arena of the world's best creators.
            </p>
          </div>
        </div>
        {/* Accent Detail */}
        <div className="absolute top-12 left-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-[2px] bg-primary"></div>
            <span className="text-primary font-bold tracking-widest text-sm uppercase">EST. 2024</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 bg-background-light dark:bg-background-dark relative">
        {/* Auth Toggle */}
        <div className="absolute top-12 right-12">
          <div className="flex p-1 bg-primary/10 dark:bg-primary/5 rounded-full border border-primary/20">
            <button className="px-6 py-2 rounded-full bg-primary text-background-dark font-bold text-sm transition-all">Sign In</button>
            <button className="px-6 py-2 rounded-full text-slate-500 dark:text-slate-400 font-bold text-sm hover:text-primary transition-all">Create Account</button>
          </div>
        </div>

        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome Back</h2>
            <p className="text-slate-500 dark:text-slate-400">Ready to climb the rankings today?</p>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center justify-center gap-3 w-full py-4 rounded-full border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 hover:bg-primary/10 transition-all group">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="currentColor"></path>
              </svg>
              <span className="font-medium">Continue with Google</span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-4 rounded-full border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 hover:bg-primary/10 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05 1.72-3.1 1.72-.92 0-1.39-.56-2.52-.56-1.13 0-1.65.54-2.5.54-1.04 0-2.18-.84-3.15-1.78-2.05-1.98-3.62-5.59-3.62-8.73 0-3.32 1.75-5.08 3.37-5.08 1 0 1.76.54 2.5.54.72 0 1.25-.54 2.4-.54 1.34 0 3.03.74 3.9 1.95-2.73 1.5-2.3 5.4.38 6.6-.54 1.4-1.25 2.8-2.36 3.86zM13.43 1c0 1.5-.94 2.76-2.2 3.52-.2-.95.2-2.14.94-3.08.76-.94 1.83-1.44 2.62-1.44.1.34.1.68.1 1z"></path>
                </svg>
                <span className="font-medium text-sm">Apple</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-4 rounded-full border border-slate-200 dark:border-primary/20 bg-white dark:bg-primary/5 hover:bg-primary/10 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.947 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.946 2.419-2.157 2.419z"></path>
                </svg>
                <span className="font-medium text-sm">Discord</span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-slate-200 dark:border-primary/10"></div>
            <span className="flex-shrink mx-4 text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">or sign in with email</span>
            <div className="flex-grow border-t border-slate-200 dark:border-primary/10"></div>
          </div>

          {/* Input Fields */}
          <div className="space-y-4">
            <div className="space-y-2 focus-within:shadow-[0_0_15px_rgba(242,208,13,0.3)] transition-all rounded-full p-1">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70 ml-1">Email Address</label>
              <input
                className="w-full px-6 py-4 bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/20 rounded-full focus:outline-none focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                placeholder="legend@goat.com"
                type="email"
              />
            </div>
            <div className="space-y-2 focus-within:shadow-[0_0_15px_rgba(242,208,13,0.3)] transition-all rounded-full p-1">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70">Password</label>
                <a className="text-xs font-medium text-primary hover:underline transition-all" href="#">Forgot?</a>
              </div>
              <input
                className="w-full px-6 py-4 bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/20 rounded-full focus:outline-none focus:border-primary transition-all text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                placeholder="••••••••"
                type="password"
              />
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center space-x-2 px-1">
            <input
              className="w-4 h-4 rounded border-primary/40 text-primary focus:ring-primary/20 bg-background-dark"
              id="remember"
              type="checkbox"
            />
            <label className="text-sm font-medium text-slate-500 dark:text-slate-400" htmlFor="remember">Keep me logged in for the next challenge</label>
          </div>

          {/* CTA Button */}
          <Link to="/feed">
            <button className="w-full py-5 bg-primary text-background-dark font-black text-lg rounded-full shadow-[0_10px_30px_rgba(242,208,13,0.3)] hover:shadow-[0_15px_40px_rgba(242,208,13,0.5)] transform hover:-translate-y-1 transition-all uppercase tracking-widest mt-4">
              Become a GOAT
            </button>
          </Link>

          {/* Footer Links */}
          <p className="text-center text-sm text-slate-500 dark:text-slate-600">
            By entering, you agree to our
            <a className="text-slate-400 dark:text-slate-400 underline decoration-primary/30 mx-1" href="#">Terms</a> and
            <a className="text-slate-400 dark:text-slate-400 underline decoration-primary/30 mx-1" href="#">Guidelines</a>.
          </p>
        </div>

        {/* Background Texture for Right Side */}
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #f2d00d 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}
          ></div>
        </div>
      </div>

      {/* Decorative Corner Accent */}
      <div className="fixed bottom-0 right-0 p-8 pointer-events-none hidden lg:block">
        <div className="flex flex-col items-end opacity-20">
          <span className="text-[120px] font-black leading-none text-primary/10 tracking-tighter">PREMIUM</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
