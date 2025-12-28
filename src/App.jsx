import { useState } from 'react';
import { useWater, WaterProvider } from './context/WaterContext';
import { Onboarding } from './components/Onboarding';
import { HydrationVisualizer } from './components/HydrationVisualizer';
import { SnarkyText } from './components/SnarkyText';
import { Controls } from './components/Controls';
import { Settings as SettingsIcon, BarChart3 } from 'lucide-react';
import { Settings } from './components/Settings';
import { Stats } from './components/Stats';
import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  const { data } = useWater();
  const isOnboarded = data.profile?.onboarded;
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'settings' | 'stats'

  if (!isOnboarded) {
    return <Onboarding />;
  }

  return (
    <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">

      {/* Settings View Overlay */}
      <AnimatePresence>
        {view === 'settings' && (
          <motion.div
            key="settings"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-50 bg-gray-900"
          >
            <Settings onBack={() => setView('dashboard')} />
          </motion.div>
        )}
        {view === 'stats' && (
          <motion.div
            key="stats"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-50 bg-gray-900"
          >
            <Stats onBack={() => setView('dashboard')} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center justify-between py-8 px-4 safe-area-padding min-h-screen">
        {/* Header */}
        <div className="w-full flex justify-between items-center mb-4 max-w-sm">
          <button
            onClick={() => setView('stats')}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-500"
          >
            <BarChart3 size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-400">IdroTroll</h1>
          <button
            onClick={() => setView('settings')}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-500"
          >
            <SettingsIcon size={24} />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm space-y-2">
          <SnarkyText />
          <HydrationVisualizer />
        </div>

        {/* Footer Controls */}
        <div className="w-full mb-8">
          <Controls />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <WaterProvider>
      <AppContent />
    </WaterProvider>
  );
}

export default App;
