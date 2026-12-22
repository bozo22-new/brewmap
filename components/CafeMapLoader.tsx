
'use client';

import dynamic from 'next/dynamic';

const CafeMap = dynamic(() => import('./CafeMap'), {
  ssr: false,
  loading: () => <div className="leaflet-map-shell" />,
});

export default CafeMap;
