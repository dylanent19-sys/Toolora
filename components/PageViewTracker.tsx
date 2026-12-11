
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      !pathname ||
      pathname.startsWith('/admin') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/go')
    ) {
      return;
    }

    fetch('/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ pagePath: pathname }),
      keepalive: true,
    }).catch((error) => {
      console.error('Visitor tracking request failed:', error);
    });
  }, [pathname]);

  return null;
}
