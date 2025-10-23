'use client';

import Card from '@/components/Card';
import Button from '@/components/Button';
import FeatureFlag, { FeatureFlagMatch, FeatureFlagSwitch } from '@/components/FeatureFlag';

/**
 * Demo component showing various ways to use the FeatureFlag components
 */
export default function FeatureFlagExamples() {
  return (
    <div className="space-y-6">
      <Card title="FeatureFlag Component Examples">
        <div className="space-y-6">
          {/* Example 1: Simple show/hide */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h4 className="font-semibold mb-2 text-sm text-gray-600 dark:text-gray-400">
              1. Simple Boolean Flag (show-new-feature)
            </h4>
            <FeatureFlag flagKey="show-new-feature">
              <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 p-3 rounded">
                ✨ This content is visible when 'show-new-feature' is enabled!
              </div>
            </FeatureFlag>
          </div>

          {/* Example 2: With fallback */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h4 className="font-semibold mb-2 text-sm text-gray-600 dark:text-gray-400">
              2. Boolean Flag with Fallback (show-new-feature)
            </h4>
            <FeatureFlag
              flagKey="show-new-feature"
              fallback={
                <div className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 p-3 rounded">
                  📦 This is the old version (flag is disabled)
                </div>
              }
            >
              <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-3 rounded">
                🚀 This is the new version (flag is enabled)
              </div>
            </FeatureFlag>
          </div>

          {/* Example 3: Match specific value */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h4 className="font-semibold mb-2 text-sm text-gray-600 dark:text-gray-400">
              3. Match Specific Value (welcome-message)
            </h4>
            <FeatureFlagMatch
              flagKey="welcome-message"
              match="Welcome!"
              fallback={
                <p className="text-gray-600 dark:text-gray-400">
                  Custom welcome message is set
                </p>
              }
            >
              <p className="text-purple-600 dark:text-purple-400 font-semibold">
                ✅ Default welcome message detected!
              </p>
            </FeatureFlagMatch>
          </div>

          {/* Example 4: Switch/case pattern */}
          <div>
            <h4 className="font-semibold mb-2 text-sm text-gray-600 dark:text-gray-400">
              4. Switch Pattern (button-color)
            </h4>
            <FeatureFlagSwitch
              flagKey="button-color"
              defaultValue="blue"
              cases={{
                blue: <Button variant="primary">Blue Button (default)</Button>,
                red: (
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                    Red Button
                  </button>
                ),
                green: (
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                    Green Button
                  </button>
                ),
                purple: (
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    Purple Button
                  </button>
                ),
              }}
              defaultCase={<Button variant="outline">Unknown Color</Button>}
            />
          </div>
        </div>
      </Card>

      <Card title="Code Examples">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 text-sm">Simple Boolean Flag:</h4>
            <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs overflow-auto">
{`<FeatureFlag flagKey="show-new-feature">
  <NewFeatureContent />
</FeatureFlag>`}
            </pre>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-sm">With Fallback:</h4>
            <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs overflow-auto">
{`<FeatureFlag 
  flagKey="show-beta" 
  fallback={<OldVersion />}
>
  <BetaVersion />
</FeatureFlag>`}
            </pre>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-sm">Match Specific Value:</h4>
            <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs overflow-auto">
{`<FeatureFlagMatch flagKey="theme" match="dark">
  <DarkModeContent />
</FeatureFlagMatch>`}
            </pre>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-sm">Switch Pattern:</h4>
            <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-xs overflow-auto">
{`<FeatureFlagSwitch
  flagKey="layout"
  cases={{
    grid: <GridLayout />,
    list: <ListLayout />,
    card: <CardLayout />
  }}
  defaultCase={<DefaultLayout />}
/>`}
            </pre>
          </div>
        </div>
      </Card>
    </div>
  );
}

