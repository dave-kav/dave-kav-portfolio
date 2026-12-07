import React from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import HomePage from './pages/HomePage';
import BlogsPage from './pages/BlogsPage';
import CommandPalette from './components/CommandPalette';
import PageFade from './components/PageFade';
import './styles/variables.css';
import './styles/global.css';
import './styles/home.css';
import './App.css';

function App() {
  const location = useLocation();

  return (
    // Honour the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      <CommandPalette />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageFade><HomePage /></PageFade>} />
          <Route path="/blogs" element={<PageFade><BlogsPage /></PageFade>} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
