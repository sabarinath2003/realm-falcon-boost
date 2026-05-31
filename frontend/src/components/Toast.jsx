import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Toast — transient notification banner.
 * Props: message, type ("success"|"error"|"warning"|"info"), visible (bool), onClose (fn), duration (ms)
 */
const types = {
  success: { bar: 'bg-[#4CAF50]', bg: 'bg-green-50',  text: 'text-green-800',  icon: '✓' },
  error:   { bar: 'bg-red-500',   bg: 'bg-red-50',    text: 'text-red-800',    icon: '✕' },
  warning: { bar: 'bg-[#FAB005]', bg: 'bg-amber-50',  text: 'text-amber-900',  icon: '⚠' },
  info:    { bar: 'bg-[#1976D2]', bg: 'bg-blue-50',   text: 'text-blue-800',   icon: 'ℹ' },
};

export default function Toast({ message, type = 'info', visible, onClose, duration = 3500 }) {
  const cfg = types[type] ?? types.info;

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [visible, duration, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-lg shadow-lg overflow-hidden max-w-sm w-full"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          role="alert"
        >
          <div className={`w-1.5 self-stretch ${cfg.bar}`} />
          <div className={`flex-1 flex items-center gap-3 ${cfg.bg} px-4 py-3`}>
            <span className={`text-lg font-bold ${cfg.text}`}>{cfg.icon}</span>
            <p className={`flex-1 text-sm font-medium ${cfg.text}`} style={{ fontFamily: 'Inter, Roboto, sans-serif' }}>
              {message}
            </p>
            <button onClick={onClose} className={`${cfg.text} opacity-60 hover:opacity-100 transition-opacity`} aria-label="Close">
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
