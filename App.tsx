import React, { useState } from 'react';
import { ViewMode } from './types';
import Concepts from './Concepts';
import Playground from './Playground';
import Chat from './Chat';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.CONCEPTS);
  const [initialChatInput, setInitialChatInput] = useState<string>('');
  
  // Helper to switch views, can be passed down
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
  };

  const handleAskTutor = (question: string) => {
    if (question === "NAVIGATE_PLAYGROUND") {
        setCurrentView(ViewMode.PLAYGROUND);
        return;
    }
    setInitialChatInput(question);
    setCurrentView(ViewMode.CHAT);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-900 text-slate-100 overflow-hidden font-sans">
      {/* Navigation Bar */}
      <nav className="h-16 border-b border-slate-700 flex items-center px-6 justify-between bg-slate-900/80 backdrop-blur z-10">
        <div className="flex items-center gap-3">
            {/* Logo: Abstract Compass/Fractal */}
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 17.77V2" className="opacity-50" />
                </svg>
            </div>
            <h1 className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            Foco Fractal
            </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setCurrentView(ViewMode.CONCEPTS)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === ViewMode.CONCEPTS 
                  ? 'bg-slate-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              Aprender
            </button>
            <button
              onClick={() => setCurrentView(ViewMode.PLAYGROUND)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === ViewMode.PLAYGROUND 
                  ? 'bg-cyan-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              Explorar
            </button>
            <button
              onClick={() => setCurrentView(ViewMode.CHAT)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === ViewMode.CHAT 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              Tutor AI
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        {currentView === ViewMode.CONCEPTS && (
            <Concepts onAskTutor={handleAskTutor} />
        )}
        
        {currentView === ViewMode.PLAYGROUND && (
            <Playground />
        )}

        {currentView === ViewMode.CHAT && (
            <Chat 
              initialInput={initialChatInput} 
              onClearInitialInput={() => setInitialChatInput('')}
            />
        )}
      </main>
    </div>
  );
};

export default App;