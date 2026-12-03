
'use client';

import dynamic from 'next/dynamic';

const CafeMap = dynamic(() => import('./CafeMap'), {
  ssr: false,
  loading: () => (
    <div className="map-loading">
      Loading café map...
    </div>
  ),
});

export default CafeMap;
