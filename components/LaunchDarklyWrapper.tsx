'use client';

import { createLaunchDarklyProvider } from '@/lib/launchdarkly-provider';
import { LAUNCHDARKLY_CLIENT_SIDE_ID, getDefaultLDContext } from '@/lib/launchdarkly-config';
import { ReactNode, useMemo } from 'react';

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

  // Create the provider component (memoized to avoid recreating on each render)
  const LDProvider = useMemo(
    () => createLaunchDarklyProvider({
      clientSideId: LAUNCHDARKLY_CLIENT_SIDE_ID,
      context,
      timeout: 5,
    }),
    [context]
  );

  return <LDProvider>{children}</LDProvider>;
}

