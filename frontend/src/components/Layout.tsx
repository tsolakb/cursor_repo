import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <Link to="/" className="text-xl font-bold tracking-tight text-rose-400">
            Social Dance Events
          </Link>
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <Link to="/" className="text-slate-300 hover:text-white">
              Browse
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-white">
                  My events
                </Link>
                <Link
                  to="/events/new"
                  className="rounded-full bg-rose-500 px-4 py-1.5 font-medium text-white hover:bg-rose-400"
                >
                  Post event
                </Link>
                <span className="hidden text-slate-500 sm:inline">Hi, {user?.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="text-slate-400 hover:text-white"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/sign-in" className="text-slate-300 hover:text-white">
                  Sign in
                </Link>
                <Link
                  to="/sign-up"
                  className="rounded-full border border-rose-500/50 px-4 py-1.5 text-rose-300 hover:bg-rose-500/10"
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
