import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/case-study')({
  component: CaseStudy,
});

function CaseStudy() {
  return (
    <main>
      <h1>Case Study</h1>
      <p>Read about how MailBandit helped our clients succeed.</p>
    </main>
  );
}
