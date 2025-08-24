import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import '../App.css';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <nav className="p-2 flex gap-4">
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
      <hr />
      <Outlet />
    </>
  );
}
