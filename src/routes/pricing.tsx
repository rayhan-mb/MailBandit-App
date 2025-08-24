import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/pricing')({
  component: Pricing,
});

function Pricing() {
  return (
    <main>
      <h1>Pricing</h1>
      <p>Choose the plan that fits your needs.</p>
    </main>
  );
}
