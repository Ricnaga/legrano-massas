'use client';

import dynamic from 'next/dynamic';

export const ClientProviders = dynamic(
  () => import('./index').then((mod) => mod.ComposeProviders),
  { ssr: false },
);
