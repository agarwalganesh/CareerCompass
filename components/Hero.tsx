import React from 'react';

interface HeroProps {
  onStart: () => void;
  onCreateResume: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart, onCreateResume }) => {
  return (
    <div className="relative w-full bg-slate-50 overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      
      {/* 1. Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none"></div>
      
      {/* 2. Gradient Overlay to fade grid at edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/0 via-slate-50/0 to-slate-50 pointer-events-none"></div>

      {/* 3. Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-emerald-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-20 relative z-10">
        
        {/* --- HERO SPLIT --- */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-20 mt-8">
          
          {/* LEFT: Copywriting & CTA */}
          <div className="flex-1 text-center lg:text-left pt-6">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 shadow-sm mb-8 animate-fadeIn hover:shadow-md transition-shadow cursor-default">
               <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
               </span>
               <span className="text-xs font-bold text-slate-600 tracking-wide uppercase">AI Engine v2.0 Live</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight animate-fadeIn delay-100">
              Launch Your Career <br className="hidden lg:block" />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                 With Intelligence
                 <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                 </svg>
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium animate-fadeIn delay-200">
              Stop scrolling through endless job boards. Upload your resume and let our AI curate the perfect <span className="text-slate-900 font-bold">Internships, Hackathons & Learning Paths</span> for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fadeIn delay-300">
                <button 
                  onClick={onStart}
                  className="group relative overflow-hidden bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-900/10 hover:shadow-2xl hover:shadow-blue-900/20 hover:-translate-y-1 transition-all"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  <span className="flex items-center gap-3">
                    <i className="fas fa-search-location text-blue-300"></i> Find Opportunities
                  </span>
                </button>
                
                <button 
                    onClick={onCreateResume}
                    className="flex items-center justify-center gap-2 px-8 py-4 text-slate-700 font-bold text-lg bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
                >
                   <i className="fas fa-file-contract text-blue-600"></i> Build Resume
                </button>
            </div>

            {/* Micro Social Proof */}
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 animate-fadeIn delay-500">
               <div className="flex items-center gap-1 text-amber-500">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
               </div>
               <p className="text-sm font-semibold text-slate-500"><span className="text-slate-900 font-bold">4.9/5</span> from Many Students</p>
            </div>
          </div>

          {/* RIGHT: Feature Visualization (3D Floating Composition) */}
          <div className="flex-1 relative w-full perspective-1000 animate-fadeIn delay-300 hidden lg:block h-[500px]">
             
             {/* Floating Elements Container */}
             <div className="relative w-full h-full flex items-center justify-center">
                
                {/* Back Layer: Abstract Decoration */}
                <div className="absolute w-[80%] h-[80%] bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full blur-3xl opacity-60 -z-10 animate-pulse"></div>

                {/* Layer 2: Main Dashboard Card */}
                <div className="w-[420px] bg-white/90 backdrop-blur-xl border border-white/50 p-5 rounded-3xl shadow-2xl z-10 transform rotate-y-[-5deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-700">
                   {/* Fake Header */}
                   <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                             <i className="fas fa-user"></i>
                         </div>
                         <div>
                             <div className="h-2 w-24 bg-slate-200 rounded mb-1"></div>
                             <div className="h-2 w-16 bg-slate-100 rounded"></div>
                         </div>
                      </div>
                      <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">
                         Active
                      </div>
                   </div>

                   {/* List Items */}
                   <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                             <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${i === 1 ? 'bg-blue-100 text-blue-600' : i === 2 ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
                                <i className={`fas ${i === 1 ? 'fa-briefcase' : i === 2 ? 'fa-code' : 'fa-book'}`}></i>
                             </div>
                             <div className="flex-1">
                                <div className="h-2.5 w-32 bg-slate-700 rounded mb-1.5 opacity-80"></div>
                                <div className="h-2 w-20 bg-slate-300 rounded opacity-60"></div>
                             </div>
                             <div className="text-emerald-500 font-bold text-xs">9{8-i}%</div>
                          </div>
                      ))}
                   </div>
                </div>

                {/* Layer 3: Floating Notification Pills */}
                {/* Top Right Float */}
                <div className="absolute top-[10%] right-[10%] bg-white p-3 rounded-2xl shadow-xl border border-slate-100 z-20 animate-float">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                         <i className="fas fa-check"></i>
                      </div>
                      <div>
                         <p className="text-xs font-bold text-slate-800">Resume Analyzed</p>
                         <p className="text-[10px] text-slate-500">Perfect match found</p>
                      </div>
                   </div>
                </div>

                {/* Bottom Left Float */}
                <div className="absolute bottom-[15%] left-[5%] bg-white p-3 rounded-2xl shadow-xl border border-slate-100 z-20 animate-float-delayed">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                         <i className="fas fa-trophy"></i>
                      </div>
                      <div>
                         <p className="text-xs font-bold text-slate-800">New Hackathon</p>
                         <p className="text-[10px] text-slate-500">Starts in 2 days</p>
                      </div>
                   </div>
                </div>

             </div>
          </div>
        </div>

        {/* --- AUTO SCROLLING PARTNERS MARQUEE --- */}
        <div className="w-full overflow-hidden border-y border-slate-200 bg-white/50 backdrop-blur-sm py-8 mb-20">
            <p className="text-center text-xs font-extrabold tracking-[0.2em] text-slate-400 mb-6 uppercase">Trusted Sources & Platforms</p>
            <div className="relative flex overflow-hidden group">
                {/* Inner Container for Animation - Duplicated for infinite loop */}
                <div className="flex animate-scroll hover:[animation-play-state:paused] whitespace-nowrap">
                     {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex gap-16 mx-8">
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fab fa-linkedin text-blue-700 text-3xl"></i> LinkedIn</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fas fa-briefcase text-blue-500 text-3xl"></i> Internshala</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fas fa-code text-purple-600 text-3xl"></i> Unstop</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fab fa-y-combinator text-orange-500 text-3xl"></i> Y Combinator</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fab fa-google text-red-500 text-3xl"></i> Google Careers</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fas fa-robot text-teal-600 text-3xl"></i> Wellfound</div>
                             <div className="flex items-center gap-2 text-xl font-bold text-slate-600 grayscale hover:grayscale-0 transition-all cursor-pointer"><i className="fas fa-building text-indigo-600 text-3xl"></i> Glassdoor</div>
                        </div>
                     ))}
                </div>
                {/* Gradient Masks for smooth fade out at edges */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg to-transparent z-10"></div>
            </div>
        </div>

        {/* --- PROBLEM VS SOLUTION SECTION --- */}
        <div className="py-10">
            <div className="text-center mb-16 animate-fadeIn delay-500">
                <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Why Choose Us</span>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">Supercharge Your Search</h2>
                <p className="text-slate-500 max-w-2xl mx-auto text-lg">Don't rely on luck. Rely on data. We bring clarity to your career path.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                {/* Feature 1 */}
                <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 hover:border-blue-200 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl text-blue-600 mb-6 relative z-10">
                        <i className="fas fa-bullseye"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10">Precision Matching</h3>
                    <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                        Our AI analyzes 50+ data points from your resume to match you with roles you are actually qualified for.
                    </p>
                </div>

                {/* Feature 2 */}
                <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 hover:border-purple-200 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-2xl text-purple-600 mb-6 relative z-10">
                        <i className="fas fa-user-shield"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10">Safe & Verified</h3>
                    <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                        We automatically filter out spam and unpaid "training" internships so you never waste your time.
                    </p>
                </div>

                {/* Feature 3 */}
                <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 hover:border-emerald-200 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                    <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-2xl text-emerald-600 mb-6 relative z-10">
                        <i className="fas fa-graduation-cap"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10">Skill Growth</h3>
                    <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                        Identify gaps in your profile and get AI-recommended courses to boost your selection chances.
                    </p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;