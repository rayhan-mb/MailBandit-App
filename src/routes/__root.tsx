import { ThemeProvider } from '@/components/theme-provider';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import '../App.css';
import { ModeToggle } from '@/components/mode-toggle';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="p-4 flex items-center justify-between">
        <nav className="flex gap-4">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>
          <Link to="/terms" className="[&.active]:font-bold">
            Terms of Service
          </Link>
          <Link to="/privacy" className="[&.active]:font-bold">
            Privacy Policy
          </Link>
          <Link to="/case-study" className="[&.active]:font-bold">
            Case Study
          </Link>
          <Link to="/pricing" className="[&.active]:font-bold">
            Pricing
          </Link>
        </nav>
        <ModeToggle />
      </div>
      <hr />
      <Outlet />
    </ThemeProvider>
  );
}
