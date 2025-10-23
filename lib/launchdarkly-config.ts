import type { LDContext } from 'launchdarkly-react-client-sdk';

/**
 * LaunchDarkly configuration
 * 
 * To use LaunchDarkly:
 * 1. Get your client-side ID from LaunchDarkly dashboard
 * 2. Add it to .env.local as NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID
 * 3. Update the context below with your user information
 */

export const LAUNCHDARKLY_CLIENT_SIDE_ID = 
  process.env.NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID || '';

/**
 * Default context for LaunchDarkly
 * Customize this based on your application's user data
 */
export const getDefaultLDContext = (): LDContext => {
  return {
    kind: 'user',
    key: process.env.NEXT_PUBLIC_LD_CONTEXT_KEY || 'anonymous-user',
    anonymous: !process.env.NEXT_PUBLIC_LD_CONTEXT_KEY,
  };
};

/**
 * Create a custom context for a specific user
 */
export const createUserContext = (userId: string, attributes?: Record<string, any>): LDContext => {
  return {
    kind: 'user',
    key: userId,
    ...attributes,
  };
};

