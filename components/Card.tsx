import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  title?: string;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, title, className = "", hover = false }: CardProps) {
  const hoverStyles = hover ? "hover:shadow-xl hover:-translate-y-1 transition-all duration-300" : "";

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 ${hoverStyles} ${className}`}>
      {title && (
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          {title}
        </h3>
      )}
      <div className="text-gray-600 dark:text-gray-300">
        {children}
      </div>
    </div>
  );
}
