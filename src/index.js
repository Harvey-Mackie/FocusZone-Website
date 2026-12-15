import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Privacy from './Privacy';
import Terms from './Terms';
import Waitlist from './Waitlist';
import Support from './Support';
import reportWebVitals from './reportWebVitals';
import { HashRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/FocusZone-Website' element={<App />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/waitlist' element={<Waitlist />} />
        <Route path='/support' element={<Support />} />
      </Routes>
    </Router>
  </React.StrictMode>
);

reportWebVitals();
