import React from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { AnimatePresence, LazyMotion, MotionConfig } from 'framer-motion';
import HomePage from './pages/HomePage';
import BlogsPage from './pages/BlogsPage';
import CommandPalette from './components/CommandPalette';
import PageFade from './components/PageFade';
import './styles/variables.css';
import './styles/global.css';
import './styles/home.css';
import './App.css';

// framer-motion's animation engine is only needed once something animates, so
// it loads after the page instead of in the main bundle.
const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default);

function App() {
  const location = useLocation();

  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <CommandPalette />

        {/* initial={false}: the first page is already pre-rendered, so show it
            as-is instead of hiding it until JavaScript fades it in. Later
            route changes still cross-fade. */}
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageFade><HomePage /></PageFade>} />
            <Route path="/blogs" element={<PageFade><BlogsPage /></PageFade>} />
          </Routes>
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
