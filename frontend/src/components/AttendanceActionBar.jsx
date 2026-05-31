import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SaveIcon = Icons['Save'] || Icons['HelpCircle'];
const DatabaseIcon = Icons['Database'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

function AttendanceActionBar({ onSave, onBackup, isSaving, isBackupLoading }) {
  const [saveTooltipVisible, setSaveTooltipVisible] = useState(false);
  const [backupTooltipVisible, setBackupTooltipVisible] = useState(false);

  const isSaveDisabled = isSaving || isBackupLoading;
  const isBackupDisabled = isSaving || isBackupLoading;

  const handleSave = () => {
    if (!isSaveDisabled) {
      onSave?.();
    }
  };

  const handleBackup = () => {
    if (!isBackupDisabled) {
      onBackup?.();
    }
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
    >
      <div className="relative flex flex-col items-end gap-3">

        <div className="relative">
          <AnimatePresence>
            {backupTooltipVisible && (
              <motion.div
                className="absolute bottom-full right-0 mb-2 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium whitespace-nowrap pointer-events-none"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                <span data-imagine-id="attendance-action-bar-backup-tooltip">Backup Data</span>
                <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            data-imagine-id="attendance-action-bar-backup-button"
            onClick={handleBackup}
            disabled={isBackupDisabled}
            onMouseEnter={() => setBackupTooltipVisible(true)}
            onMouseLeave={() => setBackupTooltipVisible(false)}
            aria-label="Backup attendance data"
            className={[
              'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold shadow-md transition-colors duration-200 border',
              isBackupDisabled
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-green-50 hover:text-green-700 hover:border-green-300 cursor-pointer',
            ].join(' ')}
            whileHover={!isBackupDisabled ? { scale: 1.04 } : {}}
            whileTap={!isBackupDisabled ? { scale: 0.97 } : {}}
          >
            {isBackupLoading ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="flex items-center"
              >
                <LoaderIcon size={16} />
              </motion.span>
            ) : (
              <DatabaseIcon size={16} />
            )}
            <span data-imagine-id="attendance-action-bar-backup-label">
              {isBackupLoading ? 'Backing up…' : 'Backup'}
            </span>
          </motion.button>
        </div>

        <div className="relative">
          <AnimatePresence>
            {saveTooltipVisible && (
              <motion.div
                className="absolute bottom-full right-0 mb-2 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium whitespace-nowrap pointer-events-none"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                <span data-imagine-id="attendance-action-bar-save-tooltip">Save Attendance</span>
                <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <AnimatePresence>
              {!isSaveDisabled && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-blue-400 opacity-40"
                  initial={{ scale: 1, opacity: 0.4 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
                />
              )}
            </AnimatePresence>

            <motion.button
              data-imagine-id="attendance-action-bar-save-button"
              onClick={handleSave}
              disabled={isSaveDisabled}
              onMouseEnter={() => setSaveTooltipVisible(true)}
              onMouseLeave={() => setSaveTooltipVisible(false)}
              aria-label="Save attendance"
              className={[
                'relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-colors duration-200',
                isSaveDisabled
                  ? 'bg-blue-300 text-white cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer',
              ].join(' ')}
              whileHover={!isSaveDisabled ? { scale: 1.08 } : {}}
              whileTap={!isSaveDisabled ? { scale: 0.94 } : {}}
            >
              {isSaving ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="flex items-center justify-center"
                >
                  <LoaderIcon size={22} />
                </motion.span>
              ) : (
                <SaveIcon size={22} />
              )}
            </motion.button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default AttendanceActionBar;
