import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import App from './App.jsx';
import './i18n.js';
// Fonts served with the site (no requests to Google): Inter for text, Cormorant Garamond for the
// name and titles. Each file covers its scripts by unicode-range, so only what a page uses loads.
import '@fontsource-variable/inter/wght.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Animations: Motion's features ship with the page, so the first ones (the name rising in)
          start with the first paint instead of waiting for a second download. reducedMotion="user"
          turns movement off for visitors whose system asks for less motion. */}
      <LazyMotion features={domMax} strict>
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
