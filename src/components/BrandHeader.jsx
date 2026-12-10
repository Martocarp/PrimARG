import React from 'react';

const rays = Array.from({ length: 16 }, (_, index) => index * 22.5);

export function BrandHeader() {
  return (
    <header className="app-header">
      <h1 className="wordmark" aria-label="PRIMARG">
        <span aria-hidden="true">PRIM<span className="wordmark-arg">A<span className="wordmark-r">R
          <svg className="wordmark-sun" viewBox="0 0 24 24" aria-hidden="true">
            {rays.map((angle) => (
              <path key={angle} d="M12 6V1" transform={`rotate(${angle} 12 12)`} />
            ))}
            <circle cx="12" cy="12" r="4.8" />
          </svg>
        </span>G</span></span>
      </h1>
      <p className="tagline">Todo tiene un origen.</p>
      <p className="introduction">
        Descubrí cómo las materias primas argentinas se transforman en los productos que utilizamos todos los días.
      </p>
    </header>
  );
}
