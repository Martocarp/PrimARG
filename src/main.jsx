import React from 'react';
import { createRoot } from 'react-dom/client';
import '@xyflow/react/dist/style.css';
import './styles/app.css';
import { RootGraph } from './components/RootGraph.jsx';
import { BrandHeader } from './components/BrandHeader.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <main className="app">
      <img className="atlas-map" src={`${import.meta.env.BASE_URL}assets/map/world.svg`} alt="" aria-hidden="true" />
      <BrandHeader />
      <RootGraph />
    </main>
  </React.StrictMode>,
);
