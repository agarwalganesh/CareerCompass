import React, { useRef, useState } from 'react';

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="text-center pt-12 px-4 animate-fadeIn">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">Let's Find Your Match</h2>
      
      <div 
        className={`bg-white max-w-lg mx-auto p-10 rounded-2xl border-2 border-dashed transition-all cursor-pointer shadow-sm hover:shadow-md
          ${isDragging ? 'border-primary bg-blue-50' : 'border-slate-300 hover:border-primary hover:bg-blue-50/50'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <div className="text-6xl text-primary mb-4 flex justify-center">
          <i className="fas fa-cloud-upload-alt"></i>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Upload Resume</h3>
        <p className="text-secondary">Drop PDF to find Internships & Hackathons.</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
        />
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-400 font-extrabold text-sm tracking-[2px] mb-4 uppercase">
          Opportunities from Top Partners
        </p>
        <div className="inline-block bg-slate-100 text-slate-500 px-6 py-2 rounded-full font-bold text-sm tracking-wide border border-dashed border-slate-300">
          COMING SOON...
        </div>
      </div>
    </div>
  );
};

export default UploadSection;