import React from 'react';
import { createRoot } from 'react-dom/client';
import './tailwind/tailwindcss.css';
import './js/theme.js';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
