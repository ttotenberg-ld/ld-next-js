'use client';

import { ReactNode } from 'react';
import { useFlag, useLaunchDarkly } from '@/lib/launchdarkly-provider';

interface FeatureFlagProps {
  /** The LaunchDarkly flag key to check */
  flagKey: string;
  /** Default value if flag is not found or LD is not ready */
  defaultValue?: boolean;
  /** Content to show when flag is true */
  children: ReactNode;
  /** Optional content to show when flag is false */
  fallback?: ReactNode;
  /** Show loading state while LD initializes (default: false) */
  showLoadingState?: boolean;
  /** Custom loading component */
  loadingComponent?: ReactNode;
}

/**
 * Conditionally render content based on a LaunchDarkly boolean feature flag
 * 
 * @example
 * ```tsx
 * <FeatureFlag flagKey="show-new-feature">
 *   <NewFeature />
 * </FeatureFlag>
 * ```
 * 
 * @example With fallback
 * ```tsx
 * <FeatureFlag 
 *   flagKey="show-new-feature" 
 *   fallback={<OldFeature />}
 * >
 *   <NewFeature />
 * </FeatureFlag>
 * ```
 */
export default function FeatureFlag({
  flagKey,
  defaultValue = false,
  children,
  fallback = null,
  showLoadingState = false,
  loadingComponent = null,
}: FeatureFlagProps) {
  const { isReady } = useLaunchDarkly();
  const flagValue = useFlag(flagKey, defaultValue);

  // Show loading state if requested and not ready
  if (showLoadingState && !isReady) {
    return <>{loadingComponent}</>;
  }

  // Render children if flag is true, otherwise render fallback
  return flagValue ? <>{children}</> : <>{fallback}</>;
}

interface FeatureFlagMatchProps {
  /** The LaunchDarkly flag key to check */
  flagKey: string;
  /** The value to match against */
  match: string | number | boolean;
  /** Default value if flag is not found */
  defaultValue?: any;
  /** Content to show when flag matches */
  children: ReactNode;
  /** Optional content to show when flag doesn't match */
  fallback?: ReactNode;
}

/**
 * Conditionally render content based on a LaunchDarkly flag matching a specific value
 * 
 * @example
 * ```tsx
 * <FeatureFlagMatch flagKey="theme" match="dark">
 *   <DarkThemeContent />
 * </FeatureFlagMatch>
 * ```
 */
export function FeatureFlagMatch({
  flagKey,
  match,
  defaultValue,
  children,
  fallback = null,
}: FeatureFlagMatchProps) {
  const flagValue = useFlag(flagKey, defaultValue);
  
  return flagValue === match ? <>{children}</> : <>{fallback}</>;
}

interface FeatureFlagSwitchProps {
  /** The LaunchDarkly flag key to check */
  flagKey: string;
  /** Default value if flag is not found */
  defaultValue?: any;
  /** Object mapping flag values to render functions or components */
  cases: Record<string, ReactNode>;
  /** Optional default case if no match */
  defaultCase?: ReactNode;
}

/**
 * Render different content based on a LaunchDarkly flag's value (switch-case pattern)
 * 
 * @example
 * ```tsx
 * <FeatureFlagSwitch
 *   flagKey="button-color"
 *   defaultValue="blue"
 *   cases={{
 *     blue: <BlueButton />,
 *     red: <RedButton />,
 *     green: <GreenButton />,
 *   }}
 *   defaultCase={<DefaultButton />}
 * />
 * ```
 */
export function FeatureFlagSwitch({
  flagKey,
  defaultValue,
  cases,
  defaultCase = null,
}: FeatureFlagSwitchProps) {
  const flagValue = useFlag(flagKey, defaultValue);
  
  return <>{cases[String(flagValue)] || defaultCase}</>;
}

