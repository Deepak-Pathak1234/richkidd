import { ShieldAlert } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function AdminProtectedRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] text-[#F2EBDD]">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#C6A15B] border-t-transparent" />
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#C6A15B]">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/account?redirect=/admin" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-[#F2EBDD]">
        <div className="max-w-md border border-[#C6A15B]/30 bg-[#1C1A17] p-8 text-center">
          <ShieldAlert className="mx-auto h-9 w-9 text-[#C6A15B]" />
          <h1 className="mt-4 font-serif text-3xl font-light">
            Admin Access Restricted
          </h1>
          <p className="mt-3 text-sm text-[#A89F91]">
            Your account does not have administrator permissions for the RICHKIDD
            control panel.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              to="/"
              className="bg-[#C6A15B] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#080808]"
            >
              Return Home
            </Link>
            <Link
              to="/shop"
              className="border border-[#F2EBDD]/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EBDD]"
            >
              Browse Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
