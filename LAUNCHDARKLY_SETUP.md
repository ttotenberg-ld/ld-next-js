# LaunchDarkly Integration Guide

This Next.js application is integrated with LaunchDarkly's **React Web SDK** for feature flag management.

## 🚀 Quick Start

### 1. Install Dependencies

Dependencies are already installed:
```bash
npm install launchdarkly-react-client-sdk @launchdarkly/observability @launchdarkly/session-replay
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp env.example .env.local
```

Edit `.env.local` and add your LaunchDarkly client-side ID:

```env
NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID=your-client-side-id-here
```

**Where to find your Client-side ID:**
1. Go to [LaunchDarkly Dashboard](https://app.launchdarkly.com)
2. Navigate to **Account settings** → **Projects**
3. Select your project
4. Go to **Environments** tab
5. Copy the **Client-side ID** (NOT the SDK key)

### 3. Run the Application

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the LaunchDarkly integration in action!

## 📚 Architecture

### Files Created

```
├── lib/
│   ├── launchdarkly-provider.tsx   # React context provider and hooks
│   └── launchdarkly-config.ts      # Configuration and context helpers
├── components/
│   ├── LaunchDarklyWrapper.tsx     # Wrapper component for provider
│   └── FeatureFlagDemo.tsx         # Demo component showing flag usage
├── app/
│   ├── layout.tsx                  # Updated with LaunchDarkly wrapper
│   └── page.tsx                    # Updated with demo section
└── env.example                     # Environment variables template
```

### How It Works

1. **LaunchDarkly Provider** (`lib/launchdarkly-provider.tsx`)
   - Uses LaunchDarkly's official React SDK with `withLDProvider` HOC
   - Exports `createLaunchDarklyProvider` to create the provider component
   - Provides React context for accessing flags throughout the app
   - Includes observability and session replay plugins pre-configured
   - Handles initialization states (error state not exposed by React SDK)
   - Compatible with Next.js App Router
   - Flag keys are kept in original format (not camel-cased)

2. **LaunchDarkly Wrapper** (`components/LaunchDarklyWrapper.tsx`)
   - Client-side wrapper component
   - Calls `createLaunchDarklyProvider` to generate the provider
   - Configures the provider with environment variables
   - Gracefully handles missing configuration

3. **Root Layout** (`app/layout.tsx`)
   - Wraps the entire application with LaunchDarkly provider
   - Makes flags available to all components

### Implementation Details

The provider uses the React SDK's `withLDProvider` Higher-Order Component (HOC) pattern:

```typescript
// In lib/launchdarkly-provider.tsx
export function createLaunchDarklyProvider(config) {
  return withLDProvider({
    clientSideID: config.clientSideId,
    context: config.context,
    options: { /* observability, streaming, etc */ },
    reactOptions: {
      useCamelCaseFlagKeys: false, // Keep original flag keys
    },
  })(ProviderComponent);
}
```

This approach ensures proper context propagation in Next.js App Router and allows the React SDK hooks (`useFlags`, `useLDClient`) to work correctly.

## 🎯 Using Feature Flags

### Method 1: Using the `FeatureFlag` Component (Easiest & Recommended)

The simplest way to show/hide content based on a flag:

```tsx
import FeatureFlag from '@/components/FeatureFlag';

export default function MyComponent() {
  return (
    <FeatureFlag flagKey="show-new-feature">
      <NewFeatureContent />
    </FeatureFlag>
  );
}
```

**With a fallback** (show different content when flag is off):

```tsx
<FeatureFlag 
  flagKey="show-beta-ui" 
  fallback={<OldUI />}
>
  <BetaUI />
</FeatureFlag>
```

**Match specific values** (for string/number flags):

```tsx
import { FeatureFlagMatch } from '@/components/FeatureFlag';

<FeatureFlagMatch flagKey="theme" match="dark">
  <DarkModeContent />
</FeatureFlagMatch>
```

**Switch pattern** (multiple values):

```tsx
import { FeatureFlagSwitch } from '@/components/FeatureFlag';

<FeatureFlagSwitch
  flagKey="layout"
  cases={{
    grid: <GridLayout />,
    list: <ListLayout />,
    card: <CardLayout />
  }}
  defaultCase={<DefaultLayout />}
/>
```

### Method 2: Using the `useFlag` Hook

For more control in your component logic:

```tsx
'use client';

import { useFlag } from '@/lib/launchdarkly-provider';

export default function MyComponent() {
  const showNewFeature = useFlag('show-new-feature', false);
  
  return (
    <div>
      {showNewFeature && (
        <div>New feature content!</div>
      )}
    </div>
  );
}
```

### Method 3: Using the `useLaunchDarkly` Hook

```tsx
'use client';

import { useLaunchDarkly } from '@/lib/launchdarkly-provider';

export default function MyComponent() {
  const { flags, isReady, client } = useLaunchDarkly();
  
  if (!isReady) return <div>Loading...</div>;
  
  return (
    <div>
      <p>Feature enabled: {String(flags['my-feature'])}</p>
      <p>All flags: {JSON.stringify(flags, null, 2)}</p>
    </div>
  );
}
```

**Note:** The React SDK doesn't expose error state directly. If initialization fails, the SDK will continue with default flag values.

### Method 4: Using the LaunchDarkly Client Directly

```tsx
'use client';

import { useLDClient } from '@/lib/launchdarkly-provider';

export default function MyComponent() {
  const client = useLDClient();
  
  const handleAction = () => {
    if (client) {
      const value = client.variation('flag-key', false);
      console.log('Flag value:', value);
    }
  };
  
  return <button onClick={handleAction}>Check Flag</button>;
}
```

## 🔧 Configuration Options

### Custom Context

To identify specific users or add custom attributes, update `lib/launchdarkly-config.ts`:

```typescript
export const getDefaultLDContext = (): LDContext => {
  return {
    kind: 'user',
    key: 'user-123',
    name: 'Jane Doe',
    email: 'jane@example.com',
    custom: {
      plan: 'premium',
      company: 'Acme Corp'
    }
  };
};
```

### Multiple Contexts

For multi-context scenarios (user + organization):

```typescript
import { createUserContext } from '@/lib/launchdarkly-config';

const context = {
  kind: 'multi',
  user: {
    key: 'user-123',
    name: 'Jane Doe'
  },
  organization: {
    key: 'org-456',
    name: 'Acme Corp'
  }
};
```

### SDK Options

The current implementation has pre-configured options in `lib/launchdarkly-provider.tsx`:

- ✅ **Streaming enabled** - Real-time flag updates via streaming connection
- ✅ **Observability plugin** - Automatic metrics and monitoring
- ✅ **Session Replay plugin** - Debug user sessions
- ✅ **Original flag keys** - Flag keys are not camel-cased for better code references compatibility

To customize SDK options, modify the `options` object in `lib/launchdarkly-provider.tsx`:

```typescript
const options: LDOptions = {
  plugins: [
    new Observability(),
    new SessionReplay(),
  ],
  streaming: true,           // ✅ Already enabled - real-time flag updates
  bootstrap: 'localStorage', // Cache flags in browser storage
  sendEvents: true,          // Send analytics events
  streamReconnectDelay: 1000, // Reconnect delay in ms (default: 1000)
  evaluationReasons: true,   // Include evaluation reasons for debugging
};
```

**Available streaming options:**
- `streaming: true` - Always maintain streaming connection (recommended, currently enabled)
- `streaming: false` - Never use streaming
- `streaming: undefined` - Only stream when listening to change events

## 📊 Features Included

- ✅ **Client-side SDK initialization** with proper error handling
- ✅ **React Context Provider** for easy flag access
- ✅ **Custom Hooks** (`useFlag`, `useLaunchDarkly`, `useLDClient`)
- ✅ **Declarative Components** (`FeatureFlag`, `FeatureFlagMatch`, `FeatureFlagSwitch`)
- ✅ **Observability Plugin** for metrics and monitoring
- ✅ **Session Replay Plugin** for debugging
- ✅ **Real-time Flag Updates** via streaming connection (enabled by default)
- ✅ **TypeScript Support** with full type safety
- ✅ **Next.js 15 App Router** compatibility
- ✅ **Graceful Error Handling** for missing configuration

## 🎨 Example Flags to Create

In your LaunchDarkly dashboard, create these example flags:

| Flag Key | Type | Description |
|----------|------|-------------|
| `show-new-feature` | Boolean | Toggle visibility of new features |
| `welcome-message` | String | Customize welcome message text |
| `button-color` | String | Change button color theme |
| `enable-analytics` | Boolean | Enable/disable analytics tracking |
| `max-items` | Number | Configure maximum items to display |

## 🔍 Testing

### Without LaunchDarkly Configuration

If you don't set the environment variable, the app will:
- Display a warning in the console
- Render normally without feature flags
- Use default flag values

### With LaunchDarkly Configuration

Once configured, you can:
- See real-time flag values on the home page
- Toggle flags in LaunchDarkly dashboard
- Watch changes appear instantly in your app

## 📖 Additional Resources

- [LaunchDarkly React Web SDK Documentation](https://docs.launchdarkly.com/sdk/client-side/react/react-web)
- [LaunchDarkly React SDK API Reference](https://launchdarkly.github.io/react-client-sdk/)
- [LaunchDarkly JavaScript SDK Documentation](https://docs.launchdarkly.com/sdk/client-side/javascript)
- [LaunchDarkly Best Practices](https://docs.launchdarkly.com/guides/best-practices)
- [Feature Flag Patterns](https://docs.launchdarkly.com/guides/flags)

## 🐛 Troubleshooting

### Error: "Network error"
- Check your internet connection
- Verify your client-side ID is correct
- Check if LaunchDarkly services are operational

### Error: "CORS errors in local development"
- Ensure you're using the **client-side ID**, not the SDK key
- Client-side IDs are meant to be public and work in browsers

### Flags not updating in real-time
- Make sure `streaming: true` is set in options
- Check browser console for connection errors
- Verify your flag targeting rules in LaunchDarkly

### "LaunchDarkly client-side ID not configured" warning
- Create a `.env.local` file
- Add `NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID=your-id`
- Restart the development server

## 🔐 Security Notes

- ✅ **Client-side IDs are safe to expose** - they're meant for public use
- ❌ **Never use SDK keys** in client-side code
- ✅ Use **targeting rules** to control who sees what features
- ✅ Enable **secure mode** for sensitive applications (see [docs](https://docs.launchdarkly.com/sdk/features/secure-mode))

## 🚢 Production Deployment

Before deploying to production:

1. Set environment variables in your hosting platform (Vercel, Netlify, etc.)
2. Use different client-side IDs for development/staging/production
3. Test flag configurations in a staging environment first
4. Set up proper error monitoring and logging
5. Consider implementing feature flag analytics

### Vercel Deployment

Add environment variables in Vercel dashboard:
```
NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID=prod-client-side-id
```

### Other Platforms

Most platforms support `.env` variables similarly. Check your platform's documentation for specific instructions.

---

**Need Help?** Open an issue or consult the [LaunchDarkly documentation](https://docs.launchdarkly.com/).

