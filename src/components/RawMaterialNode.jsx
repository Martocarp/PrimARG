import React from 'react';

export function RawMaterialNode({ data: { name, imageUrl } }) {
  return (
    <figure className="raw-material">
      <img src={imageUrl} alt="" width="128" height="128" draggable={false} />
      <figcaption>{name}</figcaption>
    </figure>
  );
}
