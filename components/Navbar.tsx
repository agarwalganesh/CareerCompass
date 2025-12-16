import React from 'react';
import { ViewState, ModalType } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  onOpenModal: (modal: ModalType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <nav className="bg-white px-[5%] py-4 flex justify-between items-center shadow-sm sticky top-0 z-50 print:hidden">
      <div 
        className="text-2xl font-extrabold text-primary flex items-center gap-2 cursor-pointer"
        onClick={() => onNavigate('HERO')}
      >
        <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-sm">
            <i className="fas fa-compass"></i>
        </div>
        Career Compass
      </div>
      <div className="flex gap-4 items-center">
        <button 
          onClick={() => onNavigate('HERO')}
          className="text-gray-700 font-medium hover:text-primary transition-colors hidden md:block"
        >
          Home
        </button>
        <button 
          onClick={() => onOpenModal(ModalType.RESUME_BUILDER)}
          className="text-gray-700 font-medium hover:text-primary transition-colors hidden md:block"
        >
          Resume Builder
        </button>
        <button 
          onClick={() => onOpenModal(ModalType.PREMIUM)}
          className="hidden md:flex items-center gap-2 text-amber-600 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-full font-bold text-sm hover:bg-amber-100 transition-colors"
        >
          <i className="fas fa-crown"></i> Go Premium
        </button>
        <button 
          onClick={() => onOpenModal(ModalType.ABOUT)}
          className="text-gray-700 font-medium hover:text-primary transition-colors"
        >
          About
        </button>
        <button 
          className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2 rounded-md font-semibold transition-colors text-sm"
          onClick={() => onOpenModal(ModalType.LOGIN)}
        >
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;