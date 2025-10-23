'use client';

import React, { ReactNode } from 'react';
import { withLDProvider, useFlags as useLDFlags, useLDClient as useReactLDClient, LDContext, LDOptions } from 'launchdarkly-react-client-sdk';
import Observability from '@launchdarkly/observability';
import SessionReplay from '@launchdarkly/session-replay';

/**
 * Hook to access LaunchDarkly status and all flags
 * This provides a compatible API with the previous custom implementation
 */
export function useLaunchDarkly() {
  const flags = useLDFlags();
  const client = useReactLDClient();

  // Check if client is initialized
  const isReady = client !== undefined;
  const error: Error | null = null; // React SDK doesn't expose error state directly

  return {
    flags,
    client,
    isReady,
    error,
  };
}

/**
 * Hook to get a specific feature flag value
 * @param flagKey The flag key to retrieve
 * @param defaultValue The default value if flag is not found
 */
export function useFlag(flagKey: string, defaultValue: any = false) {
  const flags = useLDFlags();
  
  return flags[flagKey] !== undefined ? flags[flagKey] : defaultValue;
}

/**
 * Hook to access the LaunchDarkly client directly
 */
export function useLDClient() {
  return useReactLDClient();
}

// Configuration type
interface LaunchDarklyConfig {
  clientSideId: string;
  context: LDContext;
  timeout?: number;
}

/**
 * Create a LaunchDarkly provider component
 * Call this function once to create your provider
 */
export function createLaunchDarklyProvider(config: LaunchDarklyConfig) {
  const { clientSideId, context, timeout = 5 } = config;

  const options: LDOptions = {
    plugins: [
      new Observability(),
      new SessionReplay(),
    ],
    streaming: true,
  };

  // Create a component to wrap (withLDProvider will inject props including children)
  function ProviderComponent(props: any) {
    return <>{props.children}</>;
  }

  // Wrap it with LaunchDarkly provider
  return withLDProvider({
    clientSideID: clientSideId,
    context,
    options,
    timeout,
    reactOptions: {
      useCamelCaseFlagKeys: false, // Keep original flag keys
    },
  })(ProviderComponent as any) as React.ComponentType<{ children: ReactNode }>;
}
