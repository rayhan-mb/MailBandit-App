import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/terms')({
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <main>
      <h1>Terms of Service</h1>
      <p>These are the terms of service for MailBandit.</p>
    </main>
  );
}
