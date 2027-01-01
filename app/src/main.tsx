import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/lesson.css';
import './styles/shell.css';
import './styles/ux.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
