import React, { useState } from 'react';
import { ModalType } from '../types';
import { extractTextFromPDF } from '../utils/pdfUtils';

interface ModalProps {
  type: ModalType;
  onClose: () => void;
}

const Modals: React.FC<ModalProps> = ({ type, onClose }) => {
  // Resume Data State
  const [resumeData, setResumeData] = useState({
    name: 'Khushal Agarwal',
    email: 'khushal@example.com',
    phone: '+91 98765 43210',
    education: 'B.Tech in CS',
    college: 'Jaipur Engineering College',
    skills: 'React, TypeScript, Node.js',
    projectTitle: 'Career Compass',
    projectDesc: 'AI Aggregator for students.',
    uploadedFile: null as File | null
  });

  const [isExtracting, setIsExtracting] = useState(false);

  const handlePrint = () => {
    window.print();
    // Show confirmation after the print dialog closes
    setTimeout(() => {
        alert('Resume downloaded successfully!');
    }, 500);
  };

  // 🔥 UPDATED AUTO-FILL LOGIC
  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsExtracting(true);

      try {
        // 1. PDF se text nikala
        const text = await extractTextFromPDF(file);
        
        // 2. Data dhoonda (Regex se)
        const emailMatch = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i);
        const phoneMatch = text.match(/(\+?91[\-\s]?)?[6789]\d{9}/);
        
        // 3. Name Banana (Filename se) -> "Khushal_Resume.pdf" ban jayega "Khushal Resume"
        const cleanName = file.name.replace('.pdf', '').replace(/_/g, ' ').replace(/-/g, ' ');

        // 4. Form Bhar diya (State Update)
        setResumeData(prev => ({
            ...prev,
            uploadedFile: file,
            name: cleanName, // ✅ AB NAME BHI UPDATE HOGA
            email: emailMatch ? emailMatch[0] : "", // Agar nahi mila to khali kar do
            phone: phoneMatch ? phoneMatch[0] : "",
            skills: "Extracted Skills: " + text.slice(0, 150).replace(/\n/g, " ") + "...", // Thoda text skills mein dikha do
        }));
        
        alert(`Resume Scanned! Details filled for "${cleanName}"`);

      } catch (err) {
        console.error("Auto-fill Failed:", err);
        alert("Text padhne mein dikkat aayi. Manual fill karein.");
      } finally {
        setIsExtracting(false);
      }
    }
  };

  if (type === ModalType.NONE) return null;
  const isResumeModal = type === ModalType.RESUME_BUILDER;

  return (
    <div className={`fixed inset-0 z-[200] bg-slate-900/80 backdrop-blur-sm flex justify-center items-center p-4 overflow-y-auto ${isResumeModal ? 'print:p-0 print:bg-white' : ''}`} onClick={onClose}>
      <div 
        className={`bg-white rounded-2xl w-full shadow-2xl relative overflow-hidden 
          ${isResumeModal ? 'max-w-6xl h-[90vh] flex flex-col md:flex-row print:max-w-none print:h-auto print:shadow-none' : 'max-w-md p-8 text-center'}
          ${type === ModalType.PREMIUM ? 'max-w-2xl' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="absolute top-4 right-5 text-2xl text-slate-400 cursor-pointer hover:text-slate-800 z-10 print:hidden" onClick={onClose}>&times;</span>

        {/* --- RESUME BUILDER --- */}
        {type === ModalType.RESUME_BUILDER && (
          <>
            <div className="w-full md:w-1/2 bg-slate-50 p-8 overflow-y-auto border-r border-slate-200 print:hidden text-left">
                <h2 className="text-2xl font-bold text-slate-800 mb-2"><i className="fas fa-edit text-primary"></i> Resume Builder</h2>
                
                {/* 📂 PDF UPLOAD SECTION */}
                <div className="mb-8 bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <label className="block text-xs font-bold text-blue-800 uppercase mb-2">
                        <i className="fas fa-magic mr-1"></i> Auto-fill from PDF
                    </label>
                    <div className="flex items-center gap-3">
                        <input 
                            type="file" 
                            accept=".pdf"
                            onChange={handleResumeUpload}
                            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                        />
                    </div>
                    {isExtracting && <p className="text-xs text-blue-600 font-bold mt-2 animate-pulse">Reading PDF...</p>}
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                        <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.name} onChange={e => setResumeData({...resumeData, name: e.target.value})} placeholder="Name" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                            <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.email} onChange={e => setResumeData({...resumeData, email: e.target.value})} placeholder="Email" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
                            <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.phone} onChange={e => setResumeData({...resumeData, phone: e.target.value})} placeholder="Phone" />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Degree</label>
                        <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.education} onChange={e => setResumeData({...resumeData, education: e.target.value})} placeholder="Degree" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">College</label>
                        <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.college} onChange={e => setResumeData({...resumeData, college: e.target.value})} placeholder="College" />
                    </div>
                    
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Skills</label>
                        <textarea className="w-full p-2 border border-slate-300 rounded h-20 bg-white text-slate-900" value={resumeData.skills} onChange={e => setResumeData({...resumeData, skills: e.target.value})} placeholder="Skills"></textarea>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Project Title</label>
                        <input className="w-full p-2 border border-slate-300 rounded bg-white text-slate-900" value={resumeData.projectTitle} onChange={e => setResumeData({...resumeData, projectTitle: e.target.value})} placeholder="Project Title" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Project Desc</label>
                        <textarea className="w-full p-2 border border-slate-300 rounded h-20 bg-white text-slate-900" value={resumeData.projectDesc} onChange={e => setResumeData({...resumeData, projectDesc: e.target.value})} placeholder="Description"></textarea>
                    </div>

                    <button onClick={handlePrint} className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-black mt-4"><i className="fas fa-download"></i> Download PDF</button>
                </div>
            </div>

            {/* RIGHT SIDE: LIVE PREVIEW */}
            <div className="w-full md:w-1/2 bg-white p-12 overflow-y-auto relative print:w-full print:p-0 text-left">
                <h1 className="text-4xl font-extrabold text-slate-800 uppercase mb-2">{resumeData.name}</h1>
                <p className="text-slate-600 mb-6">{resumeData.email} • {resumeData.phone}</p>
                <hr className="border-2 border-slate-800 mb-6"/>
                <h3 className="text-lg font-bold text-primary uppercase mb-2">Education</h3>
                <p className="font-bold text-slate-800">{resumeData.education}</p>
                <p className="text-slate-600 mb-6">{resumeData.college}</p>
                <h3 className="text-lg font-bold text-primary uppercase mb-2">Skills</h3>
                <p className="text-slate-700 mb-6">{resumeData.skills}</p>
                <h3 className="text-lg font-bold text-primary uppercase mb-2">Projects</h3>
                <p className="font-bold text-slate-800">{resumeData.projectTitle}</p>
                <p className="text-slate-600">{resumeData.projectDesc}</p>
                
                {resumeData.uploadedFile && (
                    <div className="mt-8 text-xs text-green-600 font-bold border border-green-200 bg-green-50 p-2 rounded inline-block print:hidden">
                        <i className="fas fa-check-circle"></i> Extracted from {resumeData.uploadedFile.name}
                    </div>
                )}
            </div>
          </>
        )}

        {/* --- REGISTRATION MODAL --- */}
        {type === ModalType.LOGIN && (
          <div className="text-left">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Student Registration</h2>
            <div className="space-y-3 mt-4">
                <input type="text" className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900" placeholder="Full Name" />
                <input type="email" className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900" placeholder="Email Address" />
                <input type="password" className="w-full p-3 border border-slate-300 rounded-lg bg-white text-slate-900" placeholder="Password" />
            </div>
            <button className="w-full bg-primary text-white py-3 rounded-lg font-bold mt-6" onClick={onClose}>Create Account</button>
          </div>
        )}

        {/* --- PREMIUM MODAL --- */}
        {type === ModalType.PREMIUM && (
          <div className="text-center">
             <h2 className="text-2xl font-bold text-slate-800 mb-2">Unlock PRO</h2>
             <p className="text-slate-500 mb-6">Get unlimited AI scans.</p>
             <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-xl font-bold" onClick={onClose}>Upgrade for ₹149</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modals;