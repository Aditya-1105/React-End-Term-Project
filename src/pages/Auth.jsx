import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [error, setError] = useState('');
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password, firstName);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-offwhite p-6">
      <div className="max-w-md w-full">
        <h1 className="font-display text-5xl text-forest text-center mb-12 tracking-wide text-amber">Roster</h1>

        <form onSubmit={handleSubmit} className="bg-white p-10 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border-t-4 border-forest">
          <h2 className="font-display text-3xl text-forest mb-8">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          {error && (
            <p className="text-[#C0392B] bg-[#C0392B]/10 p-3 mb-6 font-body text-sm border-l-2 border-[#C0392B]">
              {error.includes('invalid-credential') || error.includes('wrong-password') || error.includes('user-not-found')
                ? 'Incorrect email or password. Please try again.'
                : error.includes('email-already-in-use')
                  ? 'An account with this email already exists. Try logging in.'
                  : error.includes('weak-password')
                    ? 'Password must be at least 6 characters.'
                    : error.includes('invalid-email')
                      ? 'Please enter a valid email address.'
                      : error.includes('too-many-requests')
                        ? 'Too many attempts. Please wait a few minutes and try again.'
                        : 'Something went wrong. Please try again.'}
            </p>
          )}
          {!isLogin && (
            <div className="mb-6">
              <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">First Name</label>
              <input
                type="text"
                required={!isLogin}
                className="w-full border-b-2 border-[#6B6560]/20 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
          )}

          <div className="mb-6">
            <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">Email</label>
            <input
              type="email"
              required
              className="w-full border-b-2 border-[#6B6560]/20 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-10">
            <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full border-b-2 border-[#6B6560]/20 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full bg-forest text-offwhite py-4 font-body tracking-widest uppercase text-sm hover:bg-forest/90 transition-colors shadow-sm">
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#6B6560] font-body text-sm hover:text-forest transition-colors tracking-wide"
            >
              {isLogin ? "Don't have an account? Sign up." : "Already have an account? Log in."}
            </button>
          </div>
        </form>

        <p className="text-center mt-12 font-body italic text-[#6B6560] tracking-wide">Built for hostel life.</p>
      </div>
    </div>
  );
}
