import React from 'react';

/** Subtitle opsional (video referensi tidak menampilkan subtitle di cuplikan yang diperiksa). */
export const Subtitle: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      position: 'absolute',
      left: 120,
      right: 120,
      bottom: 70,
      textAlign: 'center',
      fontFamily: 'Arial, Helvetica, sans-serif',
      fontWeight: 800,
      fontSize: 54,
      lineHeight: 1.2,
      color: '#fff',
      textShadow: '0 0 6px #000, 0 3px 0 #000, 3px 0 0 #000, -3px 0 0 #000, 0 -3px 0 #000',
    }}
  >
    {text}
  </div>
);
