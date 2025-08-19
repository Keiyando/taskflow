import { useState } from 'react';

function AppSimple() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        TaskFlow - Debug Mode
      </h1>

      <div className="space-y-4">
        <p>React is working: {count}</p>

        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">Debug Info:</h2>
          <ul className="space-y-1 text-sm">
            <li>✓ React rendering</li>
            <li>✓ State management working</li>
            <li>✓ Tailwind CSS loaded</li>
            <li>✓ TypeScript compiled</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AppSimple;
