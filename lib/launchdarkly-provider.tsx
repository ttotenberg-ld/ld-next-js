'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as LDClient from 'launchdarkly-js-client-sdk';
import Observability from '@launchdarkly/observability';
import SessionReplay from '@launchdarkly/session-replay';

interface LaunchDarklyContextType {
  client: LDClient.LDClient | null;
  flags: Record<string, any>;
  isReady: boolean;
  error: Error | null;
}

const LaunchDarklyContext = createContext<LaunchDarklyContextType>({
  client: null,
  flags: {},
  isReady: false,
  error: null,
});

interface LaunchDarklyProviderProps {
  children: ReactNode;
  clientSideId: string;
  context: LDClient.LDContext;
  options?: LDClient.LDOptions;
  timeout?: number;
}

export function LaunchDarklyProvider({
  children,
  clientSideId,
  context,
  options = {},
  timeout = 5,
}: LaunchDarklyProviderProps) {
  const [client, setClient] = useState<LDClient.LDClient | null>(null);
  const [flags, setFlags] = useState<Record<string, any>>({});
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Initialize the LaunchDarkly client
    const ldClient = LDClient.initialize(clientSideId, context, {
      ...options,
      plugins: [
        new Observability(),
        new SessionReplay(),
        ...(options.plugins || []),
      ],
    });

    // Wait for initialization with timeout
    ldClient
      .waitForInitialization(timeout)
      .then(() => {
        setClient(ldClient);
        setFlags(ldClient.allFlags());
        setIsReady(true);
      })
      .catch((err) => {
        console.error('LaunchDarkly initialization failed:', err);
        setError(err);
        setIsReady(true); // Still set ready to true to avoid blocking the app
      });

    // Subscribe to flag changes
    const handleFlagChange = () => {
      if (ldClient) {
        setFlags(ldClient.allFlags());
      }
    };

    ldClient.on('change', handleFlagChange);

    // Cleanup on unmount
    return () => {
      ldClient.off('change', handleFlagChange);
      ldClient.close();
    };
  }, [clientSideId, context, options, timeout]);

  return (
    <LaunchDarklyContext.Provider value={{ client, flags, isReady, error }}>
      {children}
    </LaunchDarklyContext.Provider>
  );
}

export function useLaunchDarkly() {
  const context = useContext(LaunchDarklyContext);
  if (context === undefined) {
    throw new Error('useLaunchDarkly must be used within a LaunchDarklyProvider');
  }
  return context;
}

export function useFlag(flagKey: string, defaultValue: any = false) {
  const { flags, isReady } = useLaunchDarkly();
  
  if (!isReady) {
    return defaultValue;
  }
  
  return flags[flagKey] !== undefined ? flags[flagKey] : defaultValue;
}

export function useLDClient() {
  const { client } = useLaunchDarkly();
  return client;
}

