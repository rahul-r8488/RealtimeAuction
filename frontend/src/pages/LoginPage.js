import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../components/ui/Logo';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/auctions');
    } catch (err) {
      setError('Failed to login. Please check your credentials.');
    }
  };

  return (
    <div className="newsprint-texture flex min-h-[calc(100vh-120px)] items-center justify-center bg-paper px-4 py-12 text-ink">
      <div className="w-full max-w-md">
        <div className="hard-shadow-hover border border-ink bg-paper p-8 sm:p-10">
          {/* Masthead */}
          <div className="mb-8 flex flex-col items-center border-b border-ink pb-8">
            <Logo size={22} />
            <h2 className="mt-5 font-serif text-3xl font-black tracking-tight">
              Newsroom Login
            </h2>
            <p className="label-meta mt-2 text-neutral-500">
              Present your credentials at the desk
            </p>
          </div>

          {error && (
            <div
              className="mb-5 border border-editorial px-4 py-3 font-sans text-sm text-editorial"
              role="alert"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="label-meta mb-2 block text-neutral-600">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-newsprint"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="label-meta mb-2 block text-neutral-600">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-newsprint"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>
          </form>

          <p className="mt-8 border-t border-divider pt-6 text-center font-body text-sm text-neutral-600">
            Not yet a subscriber?{' '}
            <Link
              to="/register"
              className="font-semibold text-ink underline decoration-2 decoration-editorial underline-offset-4 transition-colors hover:text-editorial"
            >
              Print your byline
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
