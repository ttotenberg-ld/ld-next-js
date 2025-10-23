# Next.js + LaunchDarkly Integration

A modern Next.js 15 application with LaunchDarkly feature flag management using the official **React Web SDK**.

## 🎯 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure LaunchDarkly:**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your LaunchDarkly client-side ID:
   ```env
   NEXT_PUBLIC_LAUNCHDARKLY_CLIENT_SIDE_ID=your-client-side-id
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** to see the app with LaunchDarkly integration!

## 📖 Documentation

See [LAUNCHDARKLY_SETUP.md](./LAUNCHDARKLY_SETUP.md) for detailed documentation on:
- How to use feature flags in your components
- Configuration options
- Testing strategies
- Production deployment
- Troubleshooting

## 🚀 Features

- ✅ Next.js 15 with App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ LaunchDarkly **React Web SDK** (official React SDK with `withLDProvider`)
- ✅ Feature flag management with real-time updates
- ✅ Observability and Session Replay plugins (pre-configured)
- ✅ React hooks: `useFlag`, `useLaunchDarkly`, `useLDClient`
- ✅ Original flag keys preserved (not camel-cased)
- ✅ Dark mode support
- ✅ Responsive design

## 🎨 Using Feature Flags

### Option 1: FeatureFlag Component (Easiest)

```tsx
import FeatureFlag from '@/components/FeatureFlag';

export default function MyComponent() {
  return (
    <FeatureFlag flagKey="my-feature-flag" fallback={<OldFeature />}>
      <NewFeature />
    </FeatureFlag>
  );
}
```

### Option 2: useFlag Hook

```tsx
'use client';

import { useFlag } from '@/lib/launchdarkly-provider';

export default function MyComponent() {
  const showFeature = useFlag('my-feature-flag', false);
  
  return showFeature ? <NewFeature /> : <OldFeature />;
}
```

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── FeatureFlagDemo.tsx # LaunchDarkly demo component
│   └── LaunchDarklyWrapper.tsx # LD provider wrapper
├── lib/                    # Utility libraries
│   ├── launchdarkly-provider.tsx # LD React context & hooks
│   └── launchdarkly-config.ts    # LD configuration
├── env.example            # Environment variables template
└── LAUNCHDARKLY_SETUP.md  # Detailed setup guide
```

## 🔗 Links

- [LaunchDarkly Dashboard](https://app.launchdarkly.com)
- [LaunchDarkly React Web SDK Docs](https://docs.launchdarkly.com/sdk/client-side/react/react-web)
- [LaunchDarkly React SDK API Reference](https://launchdarkly.github.io/react-client-sdk/)
- [Next.js Documentation](https://nextjs.org/docs)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Feel free to customize this template for your needs!

---

Built with ❤️ using [Next.js](https://nextjs.org) and [LaunchDarkly](https://launchdarkly.com)

