'use client';

import { LaunchDarklyProvider } from '@/lib/launchdarkly-provider';
import { LAUNCHDARKLY_CLIENT_SIDE_ID, getDefaultLDContext } from '@/lib/launchdarkly-config';
import { ReactNode } from 'react';

interface LaunchDarklyWrapperProps {
  children: ReactNode;
}

export default function LaunchDarklyWrapper({ children }: LaunchDarklyWrapperProps) {
  // If no client-side ID is configured, render children without LaunchDarkly
  if (!LAUNCHDARKLY_CLIENT_SIDE_ID) {
    console.warn(
      'LaunchDarkly client-side ID not configured. ' +
      'Add NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID to your .env.local file.'
    );
    return <>{children}</>;
  }

  const context = getDefaultLDContext();

  return (
    <LaunchDarklyProvider
      clientSideId={LAUNCHDARKLY_CLIENT_SIDE_ID}
      context={context}
      timeout={5}
      options={{
        streaming: true, // Enable real-time streaming connection for flag updates
      }}
    >
      {children}
    </LaunchDarklyProvider>
  );
}

