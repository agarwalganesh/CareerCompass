import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  fileName: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ fileName }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Scanning Resume...");

  useEffect(() => {
    // Simulate progress bar phases
    const timer1 = setTimeout(() => {
      setProgress(30);
      setStatusText("Finding Hackathons & Events...");
    }, 600);

    const timer2 = setTimeout(() => {
      setProgress(60);
      setStatusText("Identifying Skill Gaps...");
    }, 1200);

    const timer3 = setTimeout(() => {
      setProgress(90);
      setStatusText("Curating Courses & Opportunities...");
    }, 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="text-center py-20 px-5 animate-fadeIn">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">AI Engine Running...</h2>
      <p className="text-secondary mb-8">
        Analyzing <span className="text-primary font-bold">{fileName}</span> & skills...
      </p>
      
      <div className="w-full max-w-sm h-2 bg-slate-200 rounded-full mx-auto overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-[2500ms] ease-in-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <p className="text-primary font-bold mt-4 animate-pulse">
        {statusText}
      </p>
    </div>
  );
};

export default LoadingScreen;