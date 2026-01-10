
import React, { useState, useRef, useMemo } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams, Link, useLocation } from 'react-router-dom';
import { MoleRecord, UserStats, MoleAnalysis } from './types';
import DashboardStats from './components/DashboardStats';
import MoleCard from './components/MoleCard';
import { generateMockupImage, analyzeMoleImage } from './services/geminiService';

// --- Home Component ---
const HomeView: React.FC<{ 
  moles: MoleRecord[], 
  stats: UserStats, 
  handleGenerateMockup: () => void, 
  isGeneratingMockup: boolean, 
  mockupImage: string | null,
  setMockupImage: (img: string | null) => void
}> = ({ moles, stats, handleGenerateMockup, isGeneratingMockup, mockupImage, setMockupImage }) => {
  const navigate = useNavigate();
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <header className="p-6 bg-white sticky top-0 z-10 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">MoleWatch</h1>
          <p className="text-sm text-slate-500">Good morning, Alex 👋</p>
        </div>
        <Link to="/profile" className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
          <img src="https://picsum.photos/seed/user/100" alt="Profile" />
        </Link>
      </header>

      <main className="p-6">
        <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-indigo-100 text-sm font-medium uppercase tracking-wider">Health Score</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-4xl font-bold">{stats.healthScore}</span>
              <div className="px-2 py-0.5 bg-indigo-500 bg-opacity-50 rounded-lg text-xs font-semibold">Excellent</div>
            </div>
            <p className="text-indigo-100 text-xs mt-4 leading-relaxed max-w-[200px]">
              Your skin health is better than 92% of users in your demographic.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500 rounded-full opacity-30" />
        </div>

        <DashboardStats stats={stats} />

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-800">Your Moles</h2>
          </div>
          <div className="space-y-3">
            {moles.map(mole => (
              <MoleCard key={mole.id} mole={mole} onClick={(id) => navigate(`/mole/${id}`)} />
            ))}
          </div>
        </div>

        <div className="mt-8 mb-4 p-6 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
          <h3 className="text-xl font-bold mb-2">Visualize the Future</h3>
          <p className="text-slate-400 text-sm mb-6">Generate an AI vision of your skin health journey.</p>
          <button 
            onClick={handleGenerateMockup}
            disabled={isGeneratingMockup}
            className="w-full py-3 px-4 rounded-xl font-bold text-sm bg-white text-slate-900 hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
          >
            {isGeneratingMockup ? "Generating..." : "Generate Mockup"}
          </button>
          {mockupImage && (
            <div className="mt-6 rounded-2xl overflow-hidden border border-slate-700">
              <img src={mockupImage} alt="AI Mockup" className="w-full h-auto" />
              <button onClick={() => setMockupImage(null)} className="p-4 w-full bg-slate-800 text-xs text-rose-400 font-bold">Clear</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// --- Mole Detail Component ---
const MoleDetailView: React.FC<{ moles: MoleRecord[], onDelete: (id: string) => void }> = ({ moles, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const mole = useMemo(() => moles.find(m => m.id === id), [moles, id]);

  if (!mole) return <div className="p-10 text-center">Mole not found</div>;

  const getStatusColor = (s: string) => {
    if (s === 'stable') return 'bg-emerald-500';
    if (s === 'monitoring') return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="bg-white min-h-screen pb-24 animate-in fade-in duration-300">
      <div className="relative h-72 w-full overflow-hidden">
        <img src={mole.image} className="w-full h-full object-cover" alt={mole.name} />
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 w-10 h-10 bg-black/30 backdrop-blur text-white rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
      </div>

      <div className="px-6 -mt-8 relative z-10 bg-white rounded-t-[2.5rem] pt-8">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-3xl font-bold text-slate-900">{mole.name}</h1>
          <div className={`${getStatusColor(mole.status)} px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest`}>
            {mole.status}
          </div>
        </div>
        <p className="text-slate-500 mb-6 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {mole.location}
        </p>

        {/* AI Analysis Grid */}
        {mole.analysis && (
          <div className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              AI Vision Analysis
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Asymmetry', data: mole.analysis.asymmetry },
                { label: 'Border', data: mole.analysis.border },
                { label: 'Color', data: mole.analysis.color },
                { label: 'Diameter', data: mole.analysis.diameter }
              ].map(item => (
                <div key={item.label} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">{item.label}</p>
                  <p className="text-sm font-bold text-slate-800">{item.data.label}</p>
                  <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
                    <div className="bg-indigo-500 h-full" style={{ width: `${item.data.score * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed italic">"{mole.analysis.explanation}"</p>
          </div>
        )}

        {/* History Chart Placeholder */}
        <div className="mb-8">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Historical Change</h3>
          <div className="h-40 w-full flex items-end gap-2 px-2">
            {mole.history.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <div 
                  className="w-full bg-indigo-100 rounded-t-lg transition-all group-hover:bg-indigo-300" 
                  style={{ height: `${Math.max(10, h.changePercent * 2)}%` }} 
                />
                <span className="text-[8px] text-slate-400 font-bold">{h.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 py-4 bg-slate-100 rounded-2xl font-bold text-slate-600 active:scale-95 transition-transform">Edit Record</button>
          <button 
            onClick={() => { if(confirm('Are you sure?')) { onDelete(mole.id); navigate('/'); } }}
            className="flex-1 py-4 bg-rose-50 text-rose-600 rounded-2xl font-bold active:scale-95 transition-transform"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Stats View ---
const StatsView: React.FC<{ stats: UserStats, moles: MoleRecord[] }> = ({ stats, moles }) => {
  return (
    <div className="p-6 animate-in fade-in duration-300">
      <h1 className="text-2xl font-bold mb-6">Health Analytics</h1>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Tracking Progress</h3>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-indigo-600" strokeDasharray="92, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">{stats.healthScore}%</div>
            </div>
            <div>
              <p className="text-xl font-bold">Excellent Health</p>
              <p className="text-xs text-slate-500 mt-1">Consistency is key to early detection. You've logged 12 checks this year.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-xs text-slate-500 font-medium">Logged Moles</p>
            <p className="text-2xl font-bold mt-1">{moles.length}</p>
          </div>
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-xs text-slate-500 font-medium">Photos Taken</p>
            <p className="text-2xl font-bold mt-1">{moles.length * 3}</p>
          </div>
        </div>

        <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
          <h4 className="font-bold text-indigo-900 mb-2">Checkup Recommendation</h4>
          <p className="text-xs text-indigo-700 leading-relaxed">Based on your tracking data, you should see a dermatologist in 3 months for your annual screening.</p>
        </div>
      </div>
    </div>
  );
};

// --- Profile View ---
const ProfileView: React.FC = () => {
  return (
    <div className="p-6 animate-in fade-in duration-300">
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden mb-4">
          <img src="https://picsum.photos/seed/user/200" alt="Profile" />
        </div>
        <h1 className="text-2xl font-bold">Alex Johnson</h1>
        <p className="text-sm text-slate-500">Premium Member Since 2023</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {[
          { label: 'Personal Information', icon: '👤' },
          { label: 'Medical History', icon: '📋' },
          { label: 'Notification Settings', icon: '🔔' },
          { label: 'Privacy & Security', icon: '🔒' },
          { label: 'Help & Support', icon: '❓' }
        ].map((item, i) => (
          <button key={i} className="w-full flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-50 last:border-none transition-colors">
            <div className="flex items-center gap-4">
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium text-slate-700">{item.label}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
          </button>
        ))}
      </div>

      <button className="w-full py-4 mt-8 bg-rose-50 text-rose-600 rounded-3xl font-bold active:scale-95 transition-transform">Log Out</button>
    </div>
  );
};

// --- Main App Controller ---
const AppController: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const [moles, setMoles] = useState<MoleRecord[]>([
    {
      id: '1',
      name: 'Upper Back Mole',
      location: 'Left shoulder blade',
      lastChecked: '2 days ago',
      image: 'https://picsum.photos/seed/mole1/200',
      status: 'stable',
      changes: 2,
      history: [{ date: 'Jan', changePercent: 1 }, { date: 'Feb', changePercent: 1.5 }, { date: 'Mar', changePercent: 2 }],
      analysis: {
        asymmetry: { score: 2, label: 'Symmetric' },
        border: { score: 1, label: 'Regular' },
        color: { score: 2, label: 'Uniform' },
        diameter: { score: 3, label: 'Small' },
        explanation: 'Healthy appearance with minimal changes over the last 3 months.'
      }
    },
    {
      id: '2',
      name: 'Forearm Spot',
      location: 'Right forearm near elbow',
      lastChecked: '1 week ago',
      image: 'https://picsum.photos/seed/mole2/200',
      status: 'monitoring',
      changes: 12,
      history: [{ date: 'Jan', changePercent: 5 }, { date: 'Feb', changePercent: 8 }, { date: 'Mar', changePercent: 12 }],
      analysis: {
        asymmetry: { score: 5, label: 'Mildly Asymmetric' },
        border: { score: 4, label: 'Indistinct' },
        color: { score: 5, label: 'Variegated' },
        diameter: { score: 6, label: '6mm' },
        explanation: 'Some color variation noted. Recommend monthly tracking to monitor potential evolution.'
      }
    }
  ]);

  const [stats, setStats] = useState<UserStats>({
    totalMoles: 2,
    lastCheckup: 'Oct 12, 2024',
    healthScore: 92,
    pendingReview: 1
  });

  const [isGeneratingMockup, setIsGeneratingMockup] = useState(false);
  const [mockupImage, setMockupImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);

  const handleGenerateMockup = async () => {
    setIsGeneratingMockup(true);
    const img = await generateMockupImage("A professional medical interface showing a body map and mole evolution graphs.");
    if (img) setMockupImage(img);
    setIsGeneratingMockup(false);
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsAnalyzing(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        const analysis = await analyzeMoleImage(base64);
        
        if (analysis) {
          const newMole: MoleRecord = {
            id: Date.now().toString(),
            name: `Mole ${moles.length + 1}`,
            location: 'Pending verification',
            lastChecked: 'Just now',
            image: base64,
            status: analysis.status || 'monitoring',
            changes: analysis.riskPercentage || 0,
            history: [{ date: 'New', changePercent: analysis.riskPercentage || 0 }],
            analysis: {
              asymmetry: analysis.asymmetry,
              border: analysis.border,
              color: analysis.color,
              diameter: analysis.diameter,
              explanation: analysis.explanation
            }
          };
          setMoles(prev => [newMole, ...prev]);
          setStats(prev => ({ ...prev, totalMoles: prev.totalMoles + 1 }));
          setAnalysisResult(analysis);
        }
        setIsAnalyzing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const activeNav = useMemo(() => {
    if (location.pathname === '/') return 'home';
    if (location.pathname === '/stats') return 'stats';
    if (location.pathname === '/profile') return 'profile';
    return '';
  }, [location.pathname]);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" capture="environment" className="hidden" />

      {/* Analyzing Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-[100] bg-indigo-900/80 backdrop-blur-sm flex items-center justify-center p-8">
          <div className="bg-white rounded-[3rem] p-10 shadow-2xl text-center max-w-xs animate-in zoom-in duration-300">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-xl font-bold mb-2">Analyzing Capture</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Scanning Biometrics...</p>
          </div>
        </div>
      )}

      {/* Analysis Result Modal */}
      {analysisResult && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-end justify-center p-6">
          <div className="bg-white rounded-[3rem] p-8 w-full max-w-sm animate-in slide-in-from-bottom-full duration-500">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Analysis Complete</h3>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white ${analysisResult.status === 'urgent' ? 'bg-rose-500' : 'bg-emerald-500'}`}>
                {analysisResult.status}
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed italic">"{analysisResult.explanation}"</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['asymmetry', 'border', 'color', 'diameter'].map(key => (
                <div key={key} className="bg-slate-50 p-3 rounded-2xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{key}</p>
                  <p className="text-sm font-bold">{analysisResult[key].label}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setAnalysisResult(null)} className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl active:scale-95 transition-transform">Got it</button>
          </div>
        </div>
      )}

      <div className="pb-28">
        <Routes>
          <Route path="/" element={<HomeView moles={moles} stats={stats} handleGenerateMockup={handleGenerateMockup} isGeneratingMockup={isGeneratingMockup} mockupImage={mockupImage} setMockupImage={setMockupImage} />} />
          <Route path="/stats" element={<StatsView stats={stats} moles={moles} />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="/mole/:id" element={<MoleDetailView moles={moles} onDelete={(id) => setMoles(moles.filter(m => m.id !== id))} />} />
        </Routes>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-sm glass rounded-[2.5rem] shadow-2xl p-2 flex items-center justify-between z-50">
        <Link to="/" className={`flex flex-col items-center justify-center w-14 h-14 transition-colors ${activeNav === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          <span className="text-[10px] font-bold mt-0.5">Home</span>
        </Link>
        <Link to="/stats" className={`flex flex-col items-center justify-center w-14 h-14 transition-colors ${activeNav === 'stats' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
          <span className="text-[10px] font-bold mt-0.5">Stats</span>
        </Link>
        <button onClick={() => fileInputRef.current?.click()} className="w-16 h-16 bg-indigo-600 rounded-full shadow-lg shadow-indigo-300 -translate-y-6 flex items-center justify-center text-white active:scale-90 transition-transform">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
        </button>
        <button className="flex flex-col items-center justify-center w-14 h-14 text-slate-400 opacity-50"><svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" /></svg><span className="text-[10px] font-bold mt-0.5">Alerts</span></button>
        <Link to="/profile" className={`flex flex-col items-center justify-center w-14 h-14 transition-colors ${activeNav === 'profile' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" /></Link>
      </nav>
    </div>
  );
};

const App: React.FC = () => (
  <HashRouter>
    <AppController />
  </HashRouter>
);

export default App;
