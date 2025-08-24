import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '/vite.svg';
import '../App.css';
import { Button } from '../components/ui/button';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Welcome to MailBandit</h1>
      <p>Your all-in-one email solution.</p>
      {/* Vite + React Demo UI */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <Button onClick={() => setCount(count => count + 1)} className="text-black">
          count is {count}
        </Button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMRC
        </p>
      </div>
      <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      {/* End Vite + React Demo UI */}
    </main>
  );
}
