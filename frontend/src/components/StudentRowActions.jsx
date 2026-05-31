import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const TrashIcon = Icons['Trash2'] || Icons['HelpCircle'];
const AlertIcon = Icons['AlertTriangle'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];

export default function StudentRowActions({ student_id, onDelete }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = () => {
    setShowDialog(true);
  };

  const handleCancel = () => {
    setShowDialog(false);
  };

  const handleConfirm = async () => {
    setIsDeleting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    onDelete?.(student_id);
    setIsDeleting(false);
    setShowDialog(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDeleteClick();
    }
  };

  const handleDialogKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <>
      <div className="relative inline-flex items-center justify-center">
        <motion.button
          data-imagine-id="studentrowactions-delete-btn"
          type="button"
          aria-label="Remove student"
          aria-haspopup="dialog"
          onClick={handleDeleteClick}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onFocus={() => setShowTooltip(true)}
          onBlur={() => setShowTooltip(false)}
          className="relative flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 transition-colors duration-150 hover:text-red-500 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <TrashIcon size={15} strokeWidth={2} aria-hidden="true" />
        </motion.button>

        <AnimatePresence>
          {showTooltip && (
            <motion.span
              data-imagine-id="studentrowactions-tooltip"
              role="tooltip"
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-white shadow-lg z-50"
            >
              Remove student
              <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showDialog && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            aria-describedby="confirm-dialog-desc"
            onKeyDown={handleDialogKeyDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4"
            onClick={(e) => { if (e.currentTarget === e.target) handleCancel(); }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl border border-slate-100 p-8"
            >
              <button
                data-imagine-id="studentrowactions-dialog-close"
                type="button"
                aria-label="Close dialog"
                onClick={handleCancel}
                className="absolute top-4 right-4 flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-300"
              >
                <XIcon size={14} strokeWidth={2} aria-hidden="true" />
              </button>

              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50">
                  <AlertIcon size={22} strokeWidth={2} className="text-red-500" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <h2
                    id="confirm-dialog-title"
                    data-imagine-id="studentrowactions-dialog-title"
                    className="text-base font-semibold text-slate-800 font-inter"
                  >
                    Remove Student
                  </h2>
                  <p
                    id="confirm-dialog-desc"
                    data-imagine-id="studentrowactions-dialog-desc"
                    className="text-sm text-slate-500 leading-relaxed"
                  >
                    Are you sure you want to remove student{' '}
                    <span data-imagine-id="studentrowactions-student-id" className="font-semibold text-slate-700">
                      #{student_id}
                    </span>
                    ? This action cannot be undone.
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full pt-2">
                  <motion.button
                    data-imagine-id="studentrowactions-cancel-btn"
                    type="button"
                    onClick={handleCancel}
                    disabled={isDeleting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="flex-1 py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancel
                  </motion.button>

                  <motion.button
                    data-imagine-id="studentrowactions-confirm-btn"
                    type="button"
                    onClick={handleConfirm}
                    disabled={isDeleting}
                    whileHover={{ scale: isDeleting ? 1 : 1.02 }}
                    whileTap={{ scale: isDeleting ? 1 : 0.98 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-red-500 text-sm font-medium text-white hover:bg-red-600 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isDeleting ? (
                      <>
                        <motion.span
                          data-imagine-id="studentrowactions-spinner"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
                          className="block w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full"
                        />
                        <span data-imagine-id="studentrowactions-removing-label">Removing…</span>
                      </>
                    ) : (
                      <span data-imagine-id="studentrowactions-remove-label">Remove</span>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}