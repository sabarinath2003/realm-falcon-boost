import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const XIcon = Icons['X'] || Icons['HelpCircle'];
const EyeIcon = Icons['Eye'] || Icons['HelpCircle'];
const EyeOffIcon = Icons['EyeOff'] || Icons['HelpCircle'];
const UserPlusIcon = Icons['UserPlus'] || Icons['HelpCircle'];
const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
const LockIcon = Icons['Lock'] || Icons['HelpCircle'];
const UserIcon = Icons['User'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  general: '',
};

export default function SignupModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);
      setShowPassword(false);
      setShowConfirm(false);
      setLoading(false);
      setSuccess(false);
      setTimeout(() => firstInputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const validate = () => {
    const next = { name: '', email: '', password: '', confirmPassword: '', general: '' };
    let valid = true;

    if (form.email.trim() === '') {
      next.email = 'Email is required.';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
      valid = false;
    }

    if (form.password === '') {
      next.password = 'Password is required.';
      valid = false;
    } else if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
      valid = false;
    }

    if (form.confirmPassword === '') {
      next.confirmPassword = 'Please confirm your password.';
      valid = false;
    } else if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
      valid = false;
    }

    setErrors(next);
    return valid;
  };

  const handleChange = (field) => (e) => {
    const value = e.currentTarget.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors(INITIAL_ERRORS);
    await new Promise((res) => setTimeout(res, 1200));
    const emailLower = form.email.trim().toLowerCase();
    if (emailLower === 'admin@hostel.com') {
      setErrors((prev) => ({ ...prev, general: 'An account with this email already exists.' }));
      setLoading(false);
      return;
    }
    setLoading(false);
    setSuccess(true);
    await new Promise((res) => setTimeout(res, 900));
    onSubmit?.({ name: form.name.trim(), email: emailLower });
    onClose?.();
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const panelVariants = {
    hidden: { opacity: 0, y: 32, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 20, scale: 0.97 },
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.32, ease: 'easeOut' } }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.22, ease: 'easeOut' }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="signup-modal-title"
        >
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.36, ease: 'easeOut' }}
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600" />

            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-50 opacity-60 translate-x-16 -translate-y-16 pointer-events-none" />

            <div className="relative px-8 pt-10 pb-8">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors duration-150"
                aria-label="Close sign-up modal"
              >
                <XIcon size={18} />
              </button>

              <motion.div
                custom={0}
                variants={fieldVariants}
                initial="hidden"
                animate="visible"
                className="mb-7"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
                    <UserPlusIcon size={17} className="text-white" />
                  </div>
                  <h2
                    id="signup-modal-title"
                    className="text-xl font-semibold text-slate-800 tracking-tight font-inter"
                    data-imagine-id="signupmodal-title"
                  >
                    Create Admin Account
                  </h2>
                </div>
                <p
                  className="text-sm text-slate-500 font-inter ml-12"
                  data-imagine-id="signupmodal-subtitle"
                >
                  Register to manage hostel attendance
                </p>
              </motion.div>

              <AnimatePresence>
                {errors.general && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5"
                    role="alert"
                  >
                    <div className="mt-0.5 w-4 h-4 flex-shrink-0 text-red-500">
                      {(() => { const W = Icons['AlertCircle'] || Icons['HelpCircle']; return <W size={16} />; })()}
                    </div>
                    <p
                      className="text-sm text-red-700 font-inter"
                      data-imagine-id="signupmodal-general-error"
                    >
                      {errors.general}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="mb-5 px-4 py-3 rounded-xl bg-green-50 border border-green-200 flex items-center gap-2.5"
                  >
                    <CheckCircleIcon size={16} className="text-green-600 flex-shrink-0" />
                    <p
                      className="text-sm text-green-700 font-inter font-medium"
                      data-imagine-id="signupmodal-success-msg"
                    >
                      Account created! Signing you in…
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
                  <label
                    htmlFor="signup-name"
                    className="block text-xs font-semibold text-slate-600 mb-1.5 font-inter tracking-wide"
                    data-imagine-id="signupmodal-label-name"
                  >
                    Full Name <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <UserIcon size={15} />
                    </span>
                    <input
                      ref={firstInputRef}
                      id="signup-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="e.g. Dr. Priya Sharma"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder-slate-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-150"
                    />
                  </div>
                </motion.div>

                <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-semibold text-slate-600 mb-1.5 font-inter tracking-wide"
                    data-imagine-id="signupmodal-label-email"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <MailIcon size={15} />
                    </span>
                    <input
                      id="signup-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="admin@yourhostel.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-slate-800 placeholder-slate-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-150 ${
                        errors.email
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'signup-email-error' : undefined}
                    />
                  </div>
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        id="signup-email-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="mt-1.5 text-xs text-red-600 font-inter"
                        data-imagine-id="signupmodal-email-error"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible">
                  <label
                    htmlFor="signup-password"
                    className="block text-xs font-semibold text-slate-600 mb-1.5 font-inter tracking-wide"
                    data-imagine-id="signupmodal-label-password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <LockIcon size={15} />
                    </span>
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange('password')}
                      placeholder="Min. 8 characters"
                      className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm text-slate-800 placeholder-slate-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-150 ${
                        errors.password
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                      aria-invalid={!!errors.password}
                      aria-describedby={errors.password ? 'signup-password-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-150"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {errors.password && (
                      <motion.p
                        id="signup-password-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="mt-1.5 text-xs text-red-600 font-inter"
                        data-imagine-id="signupmodal-password-error"
                      >
                        {errors.password}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="visible">
                  <label
                    htmlFor="signup-confirm"
                    className="block text-xs font-semibold text-slate-600 mb-1.5 font-inter tracking-wide"
                    data-imagine-id="signupmodal-label-confirm"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <LockIcon size={15} />
                    </span>
                    <input
                      id="signup-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={handleChange('confirmPassword')}
                      placeholder="Re-enter your password"
                      className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm text-slate-800 placeholder-slate-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-150 ${
                        errors.confirmPassword
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                      aria-invalid={!!errors.confirmPassword}
                      aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-150"
                      aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      {showConfirm ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {errors.confirmPassword && (
                      <motion.p
                        id="signup-confirm-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="mt-1.5 text-xs text-red-600 font-inter"
                        data-imagine-id="signupmodal-confirm-error"
                      >
                        {errors.confirmPassword}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div custom={5} variants={fieldVariants} initial="hidden" animate="visible" className="pt-1">
                  <motion.button
                    type="submit"
                    disabled={loading || success}
                    whileHover={{ scale: loading || success ? 1 : 1.015 }}
                    whileTap={{ scale: loading || success ? 1 : 0.985 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed text-white text-sm font-semibold font-inter tracking-wide shadow-sm transition-colors duration-150"
                    data-imagine-id="signupmodal-submit-btn"
                  >
                    {loading ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                          className="inline-flex"
                        >
                          <LoaderIcon size={16} />
                        </motion.span>
                        <span data-imagine-id="signupmodal-btn-loading-text">Creating account…</span>
                      </>
                    ) : success ? (
                      <>
                        <CheckCircleIcon size={16} />
                        <span data-imagine-id="signupmodal-btn-success-text">Success!</span>
                      </>
                    ) : (
                      <>
                        <UserPlusIcon size={16} />
                        <span data-imagine-id="signupmodal-btn-default-text">Sign Up</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </form>

              <motion.p
                custom={6}
                variants={fieldVariants}
                initial="hidden"
                animate="visible"
                className="mt-6 text-center text-xs text-slate-500 font-inter"
                data-imagine-id="signupmodal-footer-note"
              >
                Restricted to authorized hostel administrators only.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
