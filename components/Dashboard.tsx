import React, { useState, useEffect } from 'react';
import { Opportunity, OpportunityType, ModalType } from '../types';

interface DashboardProps {
  opportunities: Opportunity[];
  onOpenModal: (type: ModalType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ opportunities, onOpenModal }) => {
  // --- STATES FOR FEATURES ---
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  // 1. Load Bookmarks from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('career_compass_bookmarks');
    if (saved) {
      try {
        setBookmarkedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse bookmarks", e);
      }
    }
  }, []);

  // 2. Handle Bookmark Toggle
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let newBookmarks;
    if (bookmarkedIds.includes(id)) {
      newBookmarks = bookmarkedIds.filter(bId => bId !== id);
    } else {
      newBookmarks = [...bookmarkedIds, id];
    }
    setBookmarkedIds(newBookmarks);
    localStorage.setItem('career_compass_bookmarks', JSON.stringify(newBookmarks));
  };

  // 3. Handle CSV Export
  const handleExport = () => {
    if (opportunities.length === 0) return alert("No data to export!");
    
    // Create CSV Header and Rows
    const headers = ["Title", "Company", "Type", "Match Score", "Analysis", "Link"];
    const rows = opportunities.map(op => [
      `"${op.title.replace(/"/g, '""')}"`, 
      `"${op.companyOrOrganizer.replace(/"/g, '""')}"`, 
      op.type, 
      `${op.matchScore}%`, 
      `"${op.analysis.replace(/"/g, '""')}"`,
      op.applyLink
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    // Trigger Download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Career_Compass_Matches.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 4. Fake Analytics Alert
  const showAnalytics = () => {
    alert("🚀 Analytics Module is under development! (Coming in v2.0)");
  };

  // --- FILTERING LOGIC ---
  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = 
      opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      opp.companyOrOrganizer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'ALL' || opp.type === filterType;
    
    const matchesBookmark = showBookmarkedOnly ? bookmarkedIds.includes(opp.id) : true;

    return matchesSearch && matchesType && matchesBookmark;
  });

  const careerOps = filteredOpportunities.filter(op => op.type !== OpportunityType.LEARNING);
  const learningOps = filteredOpportunities.filter(op => op.type === OpportunityType.LEARNING);

  // Helper for colors
  const getBadgeColor = (type: string) => {
      if (type === OpportunityType.INTERNSHIP) return 'bg-blue-100 text-blue-800';
      if (type === OpportunityType.HACKATHON) return 'bg-purple-100 text-purple-800';
      if (type === OpportunityType.JOB) return 'bg-orange-100 text-orange-800';
      if (type === OpportunityType.EVENT) return 'bg-green-100 text-green-800';
      return 'bg-emerald-100 text-emerald-800';
  };

  return (
    <section className="px-[5%] py-8 animate-fadeIn">
      
      {/* --- CONTROL BAR (Search, Filter, Export) --- */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-20 z-30">
        
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto flex-grow">
            <div className="relative w-full md:w-auto">
                <i className="fas fa-search absolute left-3 top-3 text-slate-400"></i>
                <input 
                  type="text" 
                  placeholder="Search role or company..." 
                  className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg w-full md:w-64 outline-none focus:border-primary bg-white text-slate-800"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            
            <select 
              className="px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-primary bg-white text-slate-800 cursor-pointer w-full md:w-auto"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
                <option value="ALL">All Opportunities</option>
                <option value={OpportunityType.INTERNSHIP}>Internships</option>
                <option value={OpportunityType.JOB}>Jobs</option>
                <option value={OpportunityType.HACKATHON}>Hackathons</option>
                <option value={OpportunityType.EVENT}>Events</option>
                <option value={OpportunityType.LEARNING}>Learning Resources</option>
            </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 w-full md:w-auto justify-end">
            <button 
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center justify-center gap-2 border ${showBookmarkedOnly ? 'bg-pink-100 text-pink-600 border-pink-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
            >
               <i className={`${showBookmarkedOnly ? 'fas' : 'far'} fa-heart`}></i> {showBookmarkedOnly ? 'Saved' : 'Saved'}
            </button>

            <button onClick={handleExport} className="flex-1 md:flex-none px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg font-bold text-sm hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
                <i className="fas fa-file-csv"></i> Export
            </button>
            
            <button onClick={showAnalytics} className="flex-1 md:flex-none px-4 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg font-bold text-sm hover:bg-indigo-100 transition-colors hidden lg:flex items-center justify-center gap-2">
                <i className="fas fa-chart-pie"></i> Analytics
            </button>
        </div>
      </div>

      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-800">
                {showBookmarkedOnly ? '❤️ Saved Matches' : '🔥 Top Matches'}
            </h2>
            <p className="text-slate-500 text-sm">
                Showing {filteredOpportunities.length} results based on your profile.
            </p>
        </div>
        {!showBookmarkedOnly && (
            <button onClick={() => onOpenModal(ModalType.PREMIUM)} className="w-full md:w-auto bg-amber-100 text-amber-800 px-4 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-200 transition-colors">
                <i className="fas fa-crown"></i> Go Premium
            </button>
        )}
      </div>

      {/* --- NO RESULTS STATE --- */}
      {filteredOpportunities.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <i className="fas fa-search text-4xl text-slate-300 mb-4"></i>
              <p className="text-slate-500 font-bold">No matches found.</p>
              <button onClick={() => {setSearchTerm(''); setFilterType('ALL'); setShowBookmarkedOnly(false);}} className="text-primary text-sm mt-2 underline">Clear Filters</button>
          </div>
      )}

      {/* --- CAREER CARDS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
        {careerOps.map((opp) => (
          <div key={opp.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg transition-all flex flex-col group relative h-full">
             
             {/* Bookmark Button */}
             <button 
                onClick={(e) => toggleBookmark(opp.id, e)}
                className="absolute top-4 right-4 text-slate-300 hover:text-pink-500 transition-colors z-10 p-1"
                title="Save Opportunity"
             >
                 <i className={`${bookmarkedIds.includes(opp.id) ? 'fas text-pink-500' : 'far'} fa-heart text-xl`}></i>
             </button>

             <div className="flex justify-between mb-3 pr-8">
                 <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${getBadgeColor(opp.type)}`}>{opp.type}</span>
             </div>
             
             <div className="mb-2">
                {opp.isFakeOfferLikely ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1 bg-red-100 text-red-600 border border-red-200">
                        <i className="fas fa-exclamation-triangle"></i> Potentially Fake
                    </span>
                ) : opp.isVerified ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <i className="fas fa-check-circle"></i> Verified
                    </span>
                ) : null}
             </div>

             <h3 className="text-lg font-bold text-slate-800 leading-snug mb-1">{opp.title}</h3>
             <p className="text-slate-500 text-sm mb-4">{opp.companyOrOrganizer} {opp.location ? `• ${opp.location}` : ''}</p>
             
             {/* Match Score */}
             <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
                 <div className="flex justify-between text-xs font-bold mb-1">
                     <span className="text-slate-400">Match Score</span>
                     <span className={opp.matchScore > 80 ? "text-emerald-600" : "text-amber-600"}>{opp.matchScore}%</span>
                 </div>
                 <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${opp.matchScore > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{width: `${opp.matchScore}%`}}></div>
                 </div>
             </div>

             <p className="text-slate-600 text-xs mb-5 line-clamp-3 italic flex-grow">"{opp.analysis}"</p>
             
             <a href={opp.applyLink} target="_blank" rel="noreferrer" className="mt-auto block text-center border-2 border-slate-100 py-2.5 rounded-lg font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors">
                Apply Now <i className="fas fa-external-link-alt ml-1 text-xs"></i>
             </a>
          </div>
        ))}

        {/* LOCKED CARD (Only show if not in Saved mode and matches exist) */}
        {!showBookmarkedOnly && filteredOpportunities.length > 0 && (
            <div onClick={() => onOpenModal(ModalType.PREMIUM)} className="border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-6 cursor-pointer hover:bg-amber-50/50 hover:border-amber-300 transition-all group min-h-[300px]">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <i className="fas fa-lock text-3xl text-slate-400 group-hover:text-amber-500"></i>
                </div>
                <h3 className="font-bold text-slate-700 text-lg">3 Premium Matches Hidden</h3>
                <p className="text-slate-500 text-sm text-center mb-6 px-2">High-paying internships matched to your skills are locked.</p>
                <button className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg group-hover:bg-amber-600 transition-colors">Unlock Now</button>
            </div>
        )}
      </div>

      {/* --- BOOKS SECTION --- */}
      {learningOps.length > 0 && !showBookmarkedOnly && (
        <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden mt-8">
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <i className="fas fa-book-reader text-2xl text-amber-400"></i>
                    <h2 className="text-2xl font-bold">Recommended Reading</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {learningOps.map((res) => (
                        <div key={res.id} className="bg-white/10 p-5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors relative">
                             <div className="flex justify-between items-start">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">{res.platform}</span>
                                <button onClick={(e) => toggleBookmark(res.id, e)} className="text-white/50 hover:text-pink-400">
                                    <i className={`${bookmarkedIds.includes(res.id) ? 'fas text-pink-500' : 'far'} fa-heart`}></i>
                                </button>
                             </div>
                            <h3 className="text-lg font-bold mb-1">{res.title}</h3>
                            <p className="text-slate-300 text-sm mb-4">By {res.companyOrOrganizer}</p>
                            <a href={res.applyLink} target="_blank" rel="noreferrer" className="inline-block bg-amber-500 text-slate-900 font-bold py-2 px-4 rounded-lg text-sm hover:bg-amber-400 transition-colors">Read Now</a>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute top-0 right-0 p-40 bg-blue-600 rounded-full filter blur-[100px] opacity-20 -mr-20 -mt-20"></div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;