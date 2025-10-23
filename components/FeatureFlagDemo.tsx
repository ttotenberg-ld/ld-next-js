'use client';

import { useLaunchDarkly, useFlag } from '@/lib/launchdarkly-provider';
import Card from '@/components/Card';

export default function FeatureFlagDemo() {
  const { isReady, error, flags } = useLaunchDarkly();
  
  // Example: Using a specific feature flag
  const showNewFeature = useFlag('show-new-feature', false);
  const welcomeMessage = useFlag('welcome-message', 'Welcome!');
  const buttonColor = useFlag('button-color', 'blue');

  if (!isReady) {
    return (
      <Card title="🚀 LaunchDarkly Status">
        <p className="text-gray-600 dark:text-gray-400">
          Initializing LaunchDarkly...
        </p>
      </Card>
    );
  }

  // Note: React SDK doesn't expose error state, so this check may not be needed
  if (error) {
    return (
      <Card title="⚠️ LaunchDarkly Status">
        <p className="text-red-600 dark:text-red-400">
          Error initializing LaunchDarkly
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Make sure you've set NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID in your .env.local file.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card title="✅ LaunchDarkly Connected">
        <div className="space-y-4">
          <p className="text-green-600 dark:text-green-400 font-semibold">
            LaunchDarkly SDK is successfully initialized!
          </p>
          
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">
              Feature Flag Examples:
            </h4>
            
            <div className="space-y-3">
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm">show-new-feature</span>
                  <span className={`px-2 py-1 rounded text-sm font-semibold ${
                    showNewFeature 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  }`}>
                    {String(showNewFeature)}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm">welcome-message</span>
                  <span className="px-2 py-1 rounded text-sm font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {welcomeMessage}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm">button-color</span>
                  <span className="px-2 py-1 rounded text-sm font-semibold bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                    {buttonColor}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">
              All Flags ({Object.keys(flags).length}):
            </h4>
            {Object.keys(flags).length > 0 ? (
              <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs overflow-auto max-h-48">
                {JSON.stringify(flags, null, 2)}
              </pre>
            ) : (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                No flags configured yet. Create some flags in your LaunchDarkly dashboard!
              </p>
            )}
          </div>
        </div>
      </Card>

      {showNewFeature && (
        <Card title="🎉 New Feature Unlocked!">
          <p className="text-gray-700 dark:text-gray-300">
            This content is only visible when the <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">show-new-feature</code> flag is enabled.
          </p>
        </Card>
      )}
    </div>
  );
}

