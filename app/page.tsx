'use client';

import Button from "@/components/Button";
import Card from "@/components/Card";
import FeatureFlagDemo from "@/components/FeatureFlagDemo";
import FeatureFlagExamples from "@/components/FeatureFlagExamples";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Next.js + LaunchDarkly
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          A modern, fast, and scalable web application with feature flag management
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button variant="primary" size="lg">
            Get Started
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* LaunchDarkly Demo Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-10">LaunchDarkly Integration</h2>
        <FeatureFlagDemo />
      </section>

      {/* FeatureFlag Component Examples */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-10">FeatureFlag Components</h2>
        <FeatureFlagExamples />
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-10">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title="Fast Performance" hover>
            <p>
              Built with Next.js 15 for lightning-fast page loads and optimal performance.
            </p>
          </Card>
          <Card title="Modern Design" hover>
            <p>
              Beautiful, responsive UI with Tailwind CSS and dark mode support out of the box.
            </p>
          </Card>
          <Card title="Type Safety" hover>
            <p>
              Fully typed with TypeScript to catch errors early and improve developer experience.
            </p>
          </Card>
          <Card title="SEO Optimized" hover>
            <p>
              Server-side rendering and metadata configuration for better search engine visibility.
            </p>
          </Card>
          <Card title="Component Library" hover>
            <p>
              Reusable components like buttons, cards, and more to speed up development.
            </p>
          </Card>
          <Card title="Easy to Customize" hover>
            <p>
              Clean code structure and configuration files make customization straightforward.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Build Something Amazing?</h2>
        <p className="text-lg mb-6 opacity-90">
          Start customizing this template and bring your ideas to life.
        </p>
        <Button variant="secondary" size="lg">
          Start Building
        </Button>
      </section>

      {/* Button Examples Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-10">Component Examples</h2>
        <Card title="Button Variants">
          <div className="space-y-4">
            <div className="flex gap-3 flex-wrap">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
            </div>
            <div className="flex gap-3 flex-wrap items-center">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
