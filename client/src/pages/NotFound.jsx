import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg text-center px-4">
      <p className="text-7xl font-extrabold bg-gradient-to-r from-accent-lilac to-accent-cyan bg-clip-text text-transparent mb-4">
        404
      </p>
      <h1 className="text-xl font-bold text-text-primary mb-2">Page not found</h1>
      <p className="text-text-secondary mb-6">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
