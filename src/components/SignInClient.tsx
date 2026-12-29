'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { BRAND_LOGO_URL } from '@/data/landingData';
import { saveAuthUser } from '@/lib/tripStore';

function formatNameFromEmail(emailAddress: string): string {
  const localPart = emailAddress.split('@')[0] || 'Traveler';
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function SignInClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect');
  const safeRedirect =
    redirectParam && redirectParam.startsWith('/') ? redirectParam : '/trip-planner';
  const isReturningToCart = safeRedirect.startsWith('/trip-cart');

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('clara.lindqvist@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  const handleModeSwitch = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setErrorMessage(null);
    setResetNotice(null);
    if (mode === 'signup') {
      setEmail('');
      setPassword('');
    } else {
      setEmail('clara.lindqvist@example.com');
      setPassword('••••••••••••');
    }
  };

  const completeSignIn = (name: string, userEmail: string) => {
    saveAuthUser({ name: name.trim() || formatNameFromEmail(userEmail), email: userEmail.trim() });
    router.push(safeRedirect);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResetNotice(null);
    if (authMode === 'signup' && !fullName.trim()) {
      setErrorMessage('Please enter your full name to create an account.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!password.trim() || password.trim().length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    setErrorMessage(null);
    const derivedName =
      authMode === 'signup' ? fullName.trim() : formatNameFromEmail(email.trim());
    completeSignIn(derivedName, email);
  };

  const handleForgotPassword = () => {
    setErrorMessage(null);
    if (!email.trim() || !email.includes('@')) {
      setResetNotice('Enter your email above to receive a password reset link.');
      return;
    }
    setResetNotice(`Password reset link sent to ${email.trim()}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-dim">
      {/* Minimal Header */}
      <header className="bg-light-surface border-b border-warm-sand-border h-20 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src={BRAND_LOGO_URL}
              alt="Pearl Explorer — Travel Your Own"
              width={160}
              height={59}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          <Link
            href={isReturningToCart ? '/trip-cart' : '/'}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
              arrow_back
            </span>
            <span>{isReturningToCart ? 'Back to My Trip Cart' : 'Back to Home'}</span>
          </Link>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-10 md:py-14">
        <div className="max-w-4xl w-full bg-light-surface rounded-2xl border border-warm-sand-border shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Cultural Hero Panel */}
          <div className="md:col-span-5 relative min-h-[300px] md:min-h-[540px] flex flex-col justify-between p-7 sm:p-8 text-white overflow-hidden">
            <Image
              src="/images/destinations/sigiriya.jpg"
              alt="Sunrise view over Sigiriya Lion Rock in Sri Lanka"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/80"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 font-label text-label-sm text-white">
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  verified_user
                </span>
                <span>SLTDA Licensed Platform</span>
              </span>

              <h1 className="font-display text-display-sm leading-tight text-white">
                Your Sri Lankan Journey Awaits
              </h1>
              <p className="font-body text-body-md text-white/90 text-pretty">
                Sign in to manage your saved itineraries, chat with your local guide, and access
                instant booking vouchers.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 pt-6">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/70 shrink-0">
                <Image
                  src="/images/destinations/mirissa.jpg"
                  alt="Trusted Pearl Explorer traveler"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-white">
                  Trusted by 18,400+ Travelers
                </span>
                <span className="font-body text-label-sm text-white/85">
                  4.95 ★ Average Trip Rating
                </span>
              </div>
            </div>
          </div>

          {/* Right Sign-In / Sign-Up Form Panel */}
          <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center gap-5 bg-light-surface">
            {isReturningToCart && (
              <div className="rounded-xl border border-light-secondary/40 bg-light-secondary-container/50 px-4 py-3 flex items-center gap-2.5 text-light-on-secondary-container font-body text-body-sm">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  lock
                </span>
                <span>
                  Please sign in to confirm and complete your <strong>My Trip Cart</strong> booking.
                </span>
              </div>
            )}

            {/* Segmented Mode Toggle */}
            <div
              className="inline-flex self-start rounded-full bg-light-surface-dim border border-warm-sand-border p-1"
              role="tablist"
              aria-label="Authentication mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'signin'}
                onClick={() => handleModeSwitch('signin')}
                className={
                  authMode === 'signin'
                    ? 'px-5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
                    : 'px-5 py-1.5 rounded-full text-light-on-surface-variant font-label text-label-md hover:text-light-primary transition-colors'
                }
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'signup'}
                onClick={() => handleModeSwitch('signup')}
                className={
                  authMode === 'signup'
                    ? 'px-5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
                    : 'px-5 py-1.5 rounded-full text-light-on-surface-variant font-label text-label-md hover:text-light-primary transition-colors'
                }
              >
                Create Account
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {authMode === 'signin' ? 'Welcome back' : 'Create your account'}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {authMode === 'signin'
                  ? 'Sign in with your email to open your Traveler Dashboard.'
                  : 'Save custom Sri Lanka itineraries, message local guides, and manage bookings.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {authMode === 'signup' && (
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Clara Lindqvist"
                    className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>
              )}

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Email Address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="auth-password-input"
                    className="font-label text-label-sm text-light-on-surface"
                  >
                    Password
                  </label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="font-label text-label-sm text-light-on-secondary-container hover:text-light-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="auth-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-lg border border-warm-sand-border bg-light-surface pl-3.5 pr-11 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="font-body text-body-sm text-error">
                  {errorMessage}
                </p>
              )}
              {resetNotice && (
                <p className="font-body text-body-sm text-light-tertiary">{resetNotice}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity mt-1"
              >
                {authMode === 'signin'
                  ? isReturningToCart
                    ? 'Sign In & Return to Cart'
                    : 'Sign In to Dashboard'
                  : isReturningToCart
                    ? 'Create Account & Return to Cart'
                    : 'Create Account'}
              </button>
            </form>

            {/* Social Divider & Providers */}
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-warm-sand-border" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Or continue with
              </span>
              <span className="h-px flex-1 bg-warm-sand-border" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => completeSignIn('Clara Lindqvist', 'clara.lindqvist@example.com')}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  language
                </span>
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => completeSignIn('Clara Lindqvist', 'clara.lindqvist@example.com')}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  smartphone
                </span>
                <span>Apple</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
