import React from 'react';
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
