import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/privacy')({
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <main>
      <h1>Privacy Policy</h1>
      <p>This is the privacy policy for MailBandit.</p>
    </main>
  );
}
