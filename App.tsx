
import React, { useState, useEffect } from 'react';
import { MoleRecord, UserStats } from './types';
import DashboardStats from './components/DashboardStats';
import MoleCard from './components/MoleCard';
import { generateMockupImage } from './services/geminiService';

const App: React.FC = () => {
  const [moles, setMoles] = useState<MoleRecord[]>([
    {
      id: '1',
      name: 'Upper Back Mole',
      location: 'Left shoulder blade',
      lastChecked: '2 days ago',
      image: 'https://picsum.photos/seed/mole1/200',
      status: 'stable',
      changes: 0
    },
    {
      id: '2',
      name: 'Forearm Spot',
      location: 'Right forearm near elbow',
      lastChecked: '1 week ago',
      image: 'https://picsum.photos/seed/mole2/200',
      status: 'monitoring',
      changes: 12
    },
    {
      id: '3',
      name: 'Lower Leg Mole',
      location: 'Left calf',
      lastChecked: 'Just now',
      image: 'https://picsum.photos/seed/mole3/200',
      status: 'urgent',
      changes: 28
    }
  ]);

  const [stats] = useState<UserStats>({
    totalMoles: 14,
    lastCheckup: 'Oct 12, 2024',
    healthScore: 92,
    pendingReview: 1
  });

  const [isGeneratingMockup, setIsGeneratingMockup] = useState(false);
  const [mockupImage, setMockupImage] = useState<string | null>(null);

  const handleGenerateMockup = async () => {
    setIsGeneratingMockup(true);
    const img = await generateMockupImage("A dashboard showing a body map with various tracked points and health insights.");
    if (img) setMockupImage(img);
    setIsGeneratingMockup(false);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative pb-24">
      {/* Header */}
      <header className="p-6 bg-white sticky top-0 z-10 border-b border-slate-100">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">MoleWatch</h1>
            <p className="text-sm text-slate-500">Good morning, Alex 👋</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
            <img src="https://picsum.photos/seed/user/100" alt="Profile" />
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Health Score Banner */}
        <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-indigo-100 text-sm font-medium uppercase tracking-wider">Health Score</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-4xl font-bold">{stats.healthScore}</span>
              <div className="px-2 py-0.5 bg-indigo-500 bg-opacity-50 rounded-lg text-xs font-semibold">
                Excellent
              </div>
            </div>
            <p className="text-indigo-100 text-xs mt-4 leading-relaxed max-w-[200px]">
              Your skin health is better than 92% of users in your demographic.
            </p>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500 rounded-full opacity-30" />
          <div className="absolute right-4 top-4 w-12 h-12 border-4 border-indigo-400 rounded-full opacity-20" />
        </div>

        <DashboardStats stats={stats} />

        {/* Action Center */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-800">Your Moles</h2>
            <button className="text-indigo-600 text-xs font-semibold hover:underline">See All</button>
          </div>
          <div className="space-y-3">
            {moles.map(mole => (
              <MoleCard key={mole.id} mole={mole} onClick={() => console.log('Mole clicked:', mole.id)} />
            ))}
          </div>
        </div>

        {/* AI Mockup Feature Section */}
        <div className="mt-8 mb-4 p-6 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Visualize the Future</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Generate a high-end AI vision of how your skin health journey will look with professional medical-grade tracking.
            </p>
            <button 
              onClick={handleGenerateMockup}
              disabled={isGeneratingMockup}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                isGeneratingMockup 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-white text-slate-900 hover:bg-slate-100 active:scale-95'
              }`}
            >
              {isGeneratingMockup ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating AI Mockup...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  Generate Professional Mockup
                </>
              )}
            </button>
          </div>

          {/* Result of Mockup */}
          {mockupImage && (
            <div className="mt-6 rounded-2xl overflow-hidden border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <img src={mockupImage} alt="AI Mockup" className="w-full h-auto" />
              <div className="p-4 bg-slate-800 flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium italic">MoleWatch AI Concept Generated</span>
                <button 
                  onClick={() => setMockupImage(null)}
                  className="text-xs text-rose-400 font-bold hover:text-rose-300"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Persistent Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass rounded-[2.5rem] shadow-2xl p-2 flex items-center justify-between z-50">
        <button className="flex flex-col items-center justify-center w-14 h-14 text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span className="text-[10px] font-bold mt-0.5">Home</span>
        </button>
        
        <button className="flex flex-col items-center justify-center w-14 h-14 text-slate-400 hover:text-indigo-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
          <span className="text-[10px] font-bold mt-0.5">Stats</span>
        </button>

        {/* Main CTA */}
        <button className="w-16 h-16 bg-indigo-600 rounded-full shadow-lg shadow-indigo-300 -translate-y-4 flex items-center justify-center text-white active:scale-90 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>

        <button className="flex flex-col items-center justify-center w-14 h-14 text-slate-400 hover:text-indigo-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
          <span className="text-[10px] font-bold mt-0.5">Alerts</span>
        </button>

        <button className="flex flex-col items-center justify-center w-14 h-14 text-slate-400 hover:text-indigo-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
          <span className="text-[10px] font-bold mt-0.5">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
