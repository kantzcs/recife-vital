import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import PwaStatus from './components/PwaStatus.jsx';
import VitalAssistant from './components/VitalAssistant.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <PwaStatus />
    <VitalAssistant />
  </React.StrictMode>
);
