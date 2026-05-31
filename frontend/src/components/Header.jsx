import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const LogOutIcon = Icons['LogOut'] || Icons['HelpCircle'];
const ChevronDownIcon = Icons['ChevronDown'] || Icons['HelpCircle'];
const ShieldIcon = Icons['Shield'] || Icons['HelpCircle'];

export default function Header({ onLoginClick, onSignupClick, onLogout, user }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user?.name
    ? user.name.split(' ').map((n) => n?.[0]).join('').toUpperCase().slice(0, 2)
    : 'A';

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100"
      style={{ boxShadow: '0 4px 16px rgb(0 0 0 / 7%)' }}
    >
      <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        <motion.a
          href="/"
          className="flex items-center gap-2.5 select-none"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <span className="w-8 h-8 rounded-lg bg-[#1976D2] flex items-center justify-center shadow-sm">
            <ShieldIcon size={16} className="text-white" />
          </span>
          <span
            data-imagine-id="header-brand-name"
            className="text-[15px] font-semibold tracking-tight text-gray-900"
            style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
          >
            pulse&#8209;wave&#8209;momentum
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-1.5">
          {user ? (
            <div className="flex items-center gap-3" ref={dropdownRef}>
              <motion.button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-gray-50 border border-gray-200 hover:border-[#1976D2]/40 hover:bg-blue-50 transition-all duration-200"
                aria-label="User menu"
              >
                <span className="w-7 h-7 rounded-full bg-[#1976D2] flex items-center justify-center text-white text-xs font-bold">
                  {initials}
                </span>
                <span
                  data-imagine-id="header-user-name"
                  className="text-sm font-medium text-gray-700"
                  style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                >
                  {user?.name || 'Admin'}
                </span>
                <ChevronDownIcon
                  size={14}
                  className={`text-gray-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                />
              </motion.button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute top-14 right-6 w-44 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden"
                  >
                    <button
                      data-imagine-id="header-logout-btn"
                      onClick={() => { setDropdownOpen(false); onLogout?.(); }}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                    >
                      <LogOutIcon size={15} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <motion.button
                data-imagine-id="header-login-btn"
                onClick={onLoginClick}
                whileHover={{ scale: 1.03, backgroundColor: '#f0f6ff' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="px-5 py-2 rounded-full text-sm font-medium text-[#1976D2] border border-[#1976D2]/30 hover:border-[#1976D2]/60 bg-white transition-all duration-200"
                style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
              >
                Login
              </motion.button>
              <motion.button
                data-imagine-id="header-signup-btn"
                onClick={onSignupClick}
                whileHover={{ scale: 1.03, backgroundColor: '#1565C0' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="px-5 py-2 rounded-full text-sm font-medium text-white bg-[#1976D2] shadow-sm hover:shadow-md transition-all duration-200"
                style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
              >
                Sign Up
              </motion.button>
            </div>
          )}
        </nav>

        <motion.button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.92 }}
          aria-label="Toggle mobile menu"
        >
          {menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {user ? (
                <>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#1976D2] flex items-center justify-center text-white text-xs font-bold">
                      {initials}
                    </span>
                    <span
                      data-imagine-id="header-mobile-user-name"
                      className="text-sm font-medium text-gray-800"
                      style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                    >
                      {user?.name || 'Admin'}
                    </span>
                  </div>
                  <button
                    data-imagine-id="header-mobile-logout-btn"
                    onClick={() => { setMenuOpen(false); onLogout?.(); }}
                    className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors py-1"
                    style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                  >
                    <LogOutIcon size={15} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    data-imagine-id="header-mobile-login-btn"
                    onClick={() => { setMenuOpen(false); onLoginClick?.(); }}
                    className="w-full py-2.5 rounded-full text-sm font-medium text-[#1976D2] border border-[#1976D2]/30 hover:bg-blue-50 transition-colors"
                    style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                  >
                    Login
                  </button>
                  <button
                    data-imagine-id="header-mobile-signup-btn"
                    onClick={() => { setMenuOpen(false); onSignupClick?.(); }}
                    className="w-full py-2.5 rounded-full text-sm font-medium text-white bg-[#1976D2] shadow-sm transition-colors"
                    style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
