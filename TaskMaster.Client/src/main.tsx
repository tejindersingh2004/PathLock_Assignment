import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

// CRITICAL: This line imports the Bootstrap CSS stylesheet
// It enables the design and styling in App.tsx (e.g., btn, form-control, list-group classes)
import 'bootstrap/dist/css/bootstrap.min.css'; 

// Note: No other global CSS files are imported, ensuring the Bootstrap design is clean.

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
