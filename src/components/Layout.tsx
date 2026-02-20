import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  title: string;
}

export const Layout = ({ children, title }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-16">
      <header className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-40">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h1>
        </div>
      </header>
      <main className="px-4 py-4">
        {children}
      </main>
    </div>
  );
};
