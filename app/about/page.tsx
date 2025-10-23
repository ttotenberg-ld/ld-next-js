import Card from "@/components/Card";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>

      <div className="max-w-4xl mx-auto space-y-6">
        <Card title="Our Mission">
          <p>
            We are dedicated to creating modern, efficient, and beautiful web applications
            that help businesses and individuals achieve their goals.
          </p>
        </Card>

        <Card title="Our Technology">
          <p className="mb-3">
            This application is built with cutting-edge technologies:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Next.js 15 - The React Framework for Production</li>
            <li>TypeScript - Type-safe JavaScript</li>
            <li>Tailwind CSS - Utility-first CSS framework</li>
            <li>React 18 - The latest version of React</li>
          </ul>
        </Card>

        <Card title="Our Values">
          <ul className="space-y-2">
            <li><strong>Quality:</strong> We never compromise on code quality</li>
            <li><strong>Performance:</strong> Speed and efficiency are our priorities</li>
            <li><strong>User Experience:</strong> Beautiful, intuitive interfaces</li>
            <li><strong>Innovation:</strong> Always exploring new technologies</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
