import React from 'react';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: ModalType) => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 print:hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* --- BRANDING (Takes 2 Columns i.e., 50% width) --- */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-extrabold text-primary mb-4">
              <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-sm">
                <i className="fas fa-compass"></i>
              </div>
              Career Compass
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-6">
              AI-powered platform connecting students with relevant internships, hackathons, and events.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-[#0077b5] hover:text-white transition-all"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-[#1DA1F2] hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          
          {/* --- PRODUCT LINKS (Takes 1 Column) --- */}
          <div className="col-span-1">
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-xs tracking-widest border-b border-slate-100 pb-2 inline-block">Product</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li>
                <button onClick={() => onOpenModal(ModalType.RESUME_BUILDER)} className="hover:text-primary hover:translate-x-1 transition-all text-left">
                  Resume Builder
                </button>
              </li>
              <li>
                <button onClick={scrollToTop} className="hover:text-primary hover:translate-x-1 transition-all text-left">
                  Opportunity Search
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal(ModalType.PREMIUM)} className="hover:text-primary hover:translate-x-1 transition-all text-left">
                  Fake Offer Detector <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded ml-1">PRO</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal(ModalType.PREMIUM)} className="hover:text-primary hover:translate-x-1 transition-all text-left">
                  Pricing Plans
                </button>
              </li>
            </ul>
          </div>

          {/* --- RESOURCES LINKS (Takes 1 Column) --- */}
          <div className="col-span-1">
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-xs tracking-widest border-b border-slate-100 pb-2 inline-block">Resources</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li>
                <a href="https://blog.internshala.com/" target="_blank" rel="noreferrer" className="hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Career Blog
                </a>
              </li>
              <li>
                <a href="https://www.ycombinator.com/library" target="_blank" rel="noreferrer" className="hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="https://www.naukri.com/blog/" target="_blank" rel="noreferrer" className="hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Career Guide
                </a>
              </li>
              <li>
                <a href="mailto:support@careercompass.com" className="hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Help Center
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <p>&copy; {new Date().getFullYear()} Career Compass Inc.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-slate-800">Privacy Policy</span>
            <span className="cursor-pointer hover:text-slate-800">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;