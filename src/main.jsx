import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { LazyMotion, MotionConfig } from 'motion/react';
import App from './App.jsx';
import './i18n.js';
import './index.css';

const loadMotionFeatures = () => import('./lib/motionFeatures.js').then((module) => module.default);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Animations: Motion's features load once here; reducedMotion="user" turns movement off
          for visitors whose system asks for less motion. */}
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          {/* Waits for the visitor's language file before showing the page. */}
          <Suspense fallback={null}>
            <App />
          </Suspense>
        </MotionConfig>
      </LazyMotion>
    </BrowserRouter>
  </React.StrictMode>,
);
