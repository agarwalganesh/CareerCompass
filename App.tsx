import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import LoadingScreen from './components/LoadingScreen';
import Dashboard from './components/Dashboard';
import Modals from './components/Modals';
import Footer from './components/Footer';
import { ViewState, ModalType, Opportunity } from './types';
import { generateOpportunities } from './services/geminiService';
import { extractTextFromPDF } from './utils/pdfUtils';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HERO');
  const [modalType, setModalType] = useState<ModalType>(ModalType.NONE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  const handleStart = () => {
    setCurrentView('UPLOAD');
  };

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setCurrentView('LOADING');

    // Minimum visual loading time to prevent flickering (3 seconds)
    const minLoadingTime = new Promise(resolve => setTimeout(resolve, 3000));

    try {
      // Extract text from PDF
      const extractedText = await extractTextFromPDF(file);
      // Fallback to filename if extraction fails or is empty
      const query = extractedText && extractedText.trim().length > 0 ? extractedText : file.name;
      
      const apiCall = generateOpportunities(query);
      
      // Wait for both minimum time and API result
      const [_, results] = await Promise.all([minLoadingTime, apiCall]);
      
      setOpportunities(results);
      setCurrentView('DASHBOARD');
    } catch (error) {
      console.error("Failed to fetch opportunities", error);
      setOpportunities([]); // Ensure empty state on error
      await minLoadingTime;
      setCurrentView('DASHBOARD');
    }
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    if (view === 'HERO') {
        setSelectedFile(null);
        setOpportunities([]);
    }
  };

  return (
    <div className="min-h-screen bg-bg font-sans flex flex-col">
      <Navbar 
        onNavigate={handleNavigate} 
        onOpenModal={(type) => setModalType(type)} 
      />

      <main className="max-w-7xl mx-auto print:hidden flex-grow w-full">
        {currentView === 'HERO' && (
          <Hero 
            onStart={handleStart} 
            onCreateResume={() => setModalType(ModalType.RESUME_BUILDER)} 
          />
        )}
        
        {currentView === 'UPLOAD' && <UploadSection onFileSelect={handleFileSelect} />}
        
        {currentView === 'LOADING' && selectedFile && (
          <LoadingScreen fileName={selectedFile.name} />
        )}
        
        {currentView === 'DASHBOARD' && (
            <Dashboard 
                opportunities={opportunities} 
                onOpenModal={(type) => setModalType(type)}
            />
        )}
      </main>

      <Footer onOpenModal={(type) => setModalType(type)} />

      <Modals 
        type={modalType} 
        onClose={() => setModalType(ModalType.NONE)} 
      />
    </div>
  );
};

export default App;