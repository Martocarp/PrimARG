import React from 'react';
import { createRoot } from 'react-dom/client';
import '@xyflow/react/dist/style.css';
import './styles/app.css';
import { RootGraph } from './components/RootGraph.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <main className="app">
      <header className="app-header">
        <h1>PRIMARG</h1>
        <p>Materias primas argentinas</p>
      </header>
      <RootGraph />
    </main>
  </React.StrictMode>,
);
