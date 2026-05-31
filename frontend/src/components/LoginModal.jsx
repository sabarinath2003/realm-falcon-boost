import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
const LockIcon = Icons['Lock'] || Icons['HelpCircle'];
const EyeIcon = Icons['Eye'] || Icons['HelpCircle'];
const EyeOffIcon = Icons['EyeOff'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

const VALID_EMAIL = 'admin@pulsewave.com';
const VALID_PASSWORD = 'Admin@1234';

export default function LoginModal({ open, onClose, onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const emailRef = useRef(null);
  const firstFocusRef = useRef(null);
  const lastFocusRef = useRef(null);

  const emailError = emailTouched && !email.trim()
    ? 'Email is required'
    : emailTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? 'Enter a valid email address'
    : '';

  const passwordError = passwordTouched && !password
    ? 'Password is required'
    : passwordTouched && password.length < 6
    ? 'Password must be at least 6 characters'
    : '';

  useEffect(() => {
    if (open) {
      setEmail('');
      setPassword('');
      setShowPassword(false);
      setError('');
      setLoading(false);
      setEmailTouched(false);
      setPasswordTouched(false);
      setTimeout(() => emailRef.current?.focus(), 100);
    }
  }, [open]);

  const handleClose = useCallback(() => {
    if (!loading) onClose?.();
  }, [loading, onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    if (open) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, handleClose]);

  const handleTabTrap = (e) => {
    if (e.key !== 'Tab') return;
    const focusable = [
      firstFocusRef.current,
      emailRef.current,
      lastFocusRef.current,
    ].filter(Boolean);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 6) return;
    setLoading(true);
    setError('');
    await new Promise((res) => setTimeout(res, 1200));
    if (email.trim().toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
      setLoading(false);
      onSubmit?.({ email: email.trim().toLowerCase() });
      onClose?.();
    } else {
      setLoading(false);
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="login-modal-title"
          onKeyDown={handleTabTrap}
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-blue-500 to-amber-400" />

            <div className="px-8 pt-8 pb-10">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2
                    id="login-modal-title"
                    data-imagine-id="loginmodal-title"
                    className="text-2xl font-bold text-slate-900 tracking-tight font-inter"
                  >
                    Welcome back
                  </h2>
                  <p
                    data-imagine-id="loginmodal-subtitle"
                    className="mt-1 text-sm text-slate-500"
                  >
                    Sign in to access the Pulse Wave dashboard
                  </p>
                </div>
                <button
                  ref={firstFocusRef}
                  data-imagine-id="loginmodal-close-btn"
                  onClick={handleClose}
                  disabled={loading}
                  aria-label="Close login modal"
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-40"
                >
                  <XIcon size={18} />
                </button>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    data-imagine-id="loginmodal-error-alert"
                    className="flex items-start gap-3 px-4 py-3 mb-6 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    role="alert"
                  >
                    <AlertCircleIcon size={16} className="mt-0.5 shrink-0 text-red-500" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="login-email"
                    data-imagine-id="loginmodal-email-label"
                    className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-widest"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <MailIcon size={16} />
                    </span>
                    <input
                      ref={emailRef}
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.currentTarget.value)}
                      onBlur={() => setEmailTouched(true)}
                      placeholder="admin@pulsewave.com"
                      disabled={loading}
                      aria-describedby={emailError ? 'email-error' : undefined}
                      aria-invalid={!!emailError}
                      className={`w-full pl-10 pr-4 py-3 text-sm rounded-xl border bg-slate-50 text-slate-900 placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white disabled:opacity-60 ${
                        emailError ? 'border-red-400 bg-red-50' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    />
                  </div>
                  <AnimatePresence>
                    {emailError && (
                      <motion.p
                        id="email-error"
                        data-imagine-id="loginmodal-email-error"
                        className="mt-1.5 text-xs text-red-600"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        role="alert"
                      >
                        {emailError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    data-imagine-id="loginmodal-password-label"
                    className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-widest"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <LockIcon size={16} />
                    </span>
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.currentTarget.value)}
                      onBlur={() => setPasswordTouched(true)}
                      placeholder="Enter your password"
                      disabled={loading}
                      aria-describedby={passwordError ? 'password-error' : undefined}
                      aria-invalid={!!passwordError}
                      className={`w-full pl-10 pr-12 py-3 text-sm rounded-xl border bg-slate-50 text-slate-900 placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white disabled:opacity-60 ${
                        passwordError ? 'border-red-400 bg-red-50' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      disabled={loading}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors duration-150 focus:outline-none focus:text-blue-600 disabled:opacity-40"
                    >
                      {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {passwordError && (
                      <motion.p
                        id="password-error"
                        data-imagine-id="loginmodal-password-error"
                        className="mt-1.5 text-xs text-red-600"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        role="alert"
                      >
                        {passwordError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    data-imagine-id="loginmodal-forgot-password"
                    className="text-xs text-blue-600 hover:text-blue-800 transition-colors duration-150 focus:outline-none focus:underline"
                    tabIndex={0}
                    aria-label="Forgot password (not available in MVP)"
                  >
                    Forgot password?
                  </button>
                </div>

                <motion.button
                  ref={lastFocusRef}
                  type="submit"
                  data-imagine-id="loginmodal-submit-btn"
                  disabled={loading}
                  whileHover={loading ? {} : { scale: 1.015 }}
                  whileTap={loading ? {} : { scale: 0.985 }}
                  transition={{ duration: 0.12, ease: 'easeOut' }}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-8 mt-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  aria-label="Login"
                >
                  {loading ? (
                    <>
                      <LoaderIcon size={16} className="animate-spin" />
                      <span data-imagine-id="loginmodal-loading-text">Signing in…</span>
                    </>
                  ) : (
                    <span data-imagine-id="loginmodal-btn-text">Login</span>
                  )}
                </motion.button>
              </form>

              <p
                data-imagine-id="loginmodal-footer-note"
                className="mt-6 text-center text-xs text-slate-400"
              >
                Pulse Wave Momentum &mdash; Hostel Attendance Admin
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
