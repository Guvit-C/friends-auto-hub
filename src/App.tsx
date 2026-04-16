import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { DynamicForm } from './components/DynamicForm';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [view, setView] = useState<'landing' | 'form'>('landing');

  return (
    <div className="min-h-screen bg-primary-50">
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <LandingPage key="landing" onStart={() => setView('form')} />
        ) : (
          <DynamicForm key="form" onBack={() => setView('landing')} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
