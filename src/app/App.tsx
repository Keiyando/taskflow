import { useState, useEffect } from 'react';
import { useSimpleBlockStore } from '../stores/block.store';
import { useSimpleUIStore } from '../stores/ui.store';

function App() {
  const [count, setCount] = useState(0);

  // Zustand store states for testing
  const { pages, currentPageId, createPage } = useSimpleBlockStore();
  const { theme, resolvedTheme, toggleTheme } = useSimpleUIStore();

  // Create initial page for testing
  useEffect(() => {
    if (pages.size === 0) {
      createPage('Welcome Page', '👋');
    }
  }, [pages.size, createPage]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-primary">TaskFlow</h1>
          <p className="text-sm text-muted-foreground">
            Block-based outliner for managing tasks at the speed of thought
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-semibold">Welcome to TaskFlow</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A modern block-based productivity application built with React
              18.3, TypeScript 5.5, and Tailwind CSS. Ready for development!
            </p>
          </div>

          {/* Store Testing Demo */}
          <div className="flex flex-col items-center space-y-4 p-6 border border-border rounded-lg bg-card">
            <h3 className="text-xl font-medium">Zustand Store Testing</h3>

            {/* Counter Demo */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCount(count - 1)}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
              >
                -
              </button>
              <span className="text-2xl font-mono font-bold min-w-[3ch] text-center">
                {count}
              </span>
              <button
                onClick={() => setCount(count + 1)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                +
              </button>
            </div>

            {/* Store Actions */}
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={toggleTheme}
                className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
              >
                Toggle Theme ({resolvedTheme})
              </button>
              <button
                onClick={() => createPage(`Test Page ${Date.now()}`, '🧪')}
                className="px-3 py-1 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors text-sm"
              >
                Create Page
              </button>
            </div>

            {/* Store State Display */}
            <div className="text-center space-y-1">
              <p className="text-sm text-muted-foreground">
                React state: ✓ | Theme: {theme} | Pages: {pages.size} | Current:{' '}
                {currentPageId ? 'Set' : 'None'}
              </p>
              <p className="text-xs text-muted-foreground">
                Open browser DevTools → Redux to inspect Zustand state
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: 'React 18.3',
                status: '✓',
                desc: 'Latest React with concurrent features',
              },
              {
                name: 'TypeScript 5.5',
                status: '✓',
                desc: 'Strict type checking enabled',
              },
              {
                name: 'Tailwind CSS',
                status: '✓',
                desc: 'Utility-first styling with design system',
              },
              {
                name: 'Zustand + Immer',
                status: '✓',
                desc: 'State management with immutable updates',
              },
              {
                name: 'DevTools',
                status: '✓',
                desc: 'Redux DevTools integration enabled',
              },
              {
                name: 'Vite',
                status: '✓',
                desc: 'Lightning fast development server',
              },
            ].map(item => (
              <div
                key={item.name}
                className="p-4 border border-border rounded-lg bg-card"
              >
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-green-500 font-bold">
                    {item.status}
                  </span>
                  <h4 className="font-medium">{item.name}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Next Steps */}
          <div className="p-6 border border-border rounded-lg bg-muted/50">
            <h3 className="text-lg font-medium mb-3">Next Development Steps</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>
                  Ticket #002: Implement core data models and TypeScript
                  interfaces ✓
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>
                  Ticket #003: Set up Zustand stores with Immer integration ✓
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-muted-foreground rounded-full"></span>
                <span>Ticket #004: Build the core block editor components</span>
              </li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          TaskFlow v0.1.0 - Development Environment Ready
        </div>
      </footer>
    </div>
  );
}

export default App;
