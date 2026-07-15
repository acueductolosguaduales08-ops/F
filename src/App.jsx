import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Intro from './components/common/Intro';
import Home from './pages/Home';
import Encuestas from './pages/Encuestas';
import ErrorBoundary from './components/common/ErrorBoundary';

const INTRO_SEEN_KEY = 'acueducto_intro_seen';

function App() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem(INTRO_SEEN_KEY));

  const handleIntroFinish = () => {
    sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    setShowIntro(false);
  };

  if (showIntro) {
    return <Intro onFinish={handleIntroFinish} />;
  }

  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/encuestas" element={<Encuestas />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
