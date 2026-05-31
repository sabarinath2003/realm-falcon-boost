import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const ShieldCheck = Icons['ShieldCheck'] || Icons['HelpCircle'];
const ShieldAlert = Icons['ShieldAlert'] || Icons['HelpCircle'];
const X = Icons['X'] || Icons['HelpCircle'];
const DatabaseBackup = Icons['DatabaseBackup'] || Icons['HelpCircle'];

const DISMISS_KEY = 'backup_banner_dismissed';

function getBackupStatus(last_backup_date) {
  if (!last_backup_date) {
    return { type: 'warning', label: 'No backup found', detail: 'No backup has been recorded yet.' };
  }
  const last = new Date(last_backup_date);
  const now = new Date();
  const diffMs = now - last;
  const diffHours = diffMs / (1000 * 60 * 60);
  if (diffHours > 24) {
    const diffDays = Math.floor(diffHours / 24);
    return {
      type: 'warning',
      label: `Backup overdue by ${diffDays} day${diffDays > 1 ? 's' : ''}`,
      detail: `Last backup: ${last.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}`,
    };
  }
  return {
    type: 'success',
    label: 'Backup up to date',
    detail: `Last backup: ${last.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}`,
  };
}

export default function BackupStatusBanner({ last_backup_date, show }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, []);

  const visible = show && !dismissed;
  const status = getBackupStatus(last_backup_date);
  const isWarning = status.type === 'warning';

  const StatusIcon = isWarning ? ShieldAlert : ShieldCheck;

  const gradientClass = isWarning
    ? 'from-amber-50 via-amber-50 to-orange-50 border-amber-200'
    : 'from-green-50 via-emerald-50 to-teal-50 border-green-200';

  const iconBgClass = isWarning
    ? 'bg-amber-100 text-amber-600'
    : 'bg-green-100 text-green-600';

  const labelClass = isWarning ? 'text-amber-800' : 'text-green-800';
  const detailClass = isWarning ? 'text-amber-600' : 'text-green-600';
  const dotClass = isWarning ? 'bg-amber-400' : 'bg-green-400';
  const dismissClass = isWarning
    ? 'text-amber-400 hover:text-amber-700 hover:bg-amber-100'
    : 'text-green-400 hover:text-green-700 hover:bg-green-100';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="backup-banner"
          initial={{ opacity: 0, y: -16, scaleY: 0.92 }}
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          exit={{ opacity: 0, y: -12, scaleY: 0.95 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className={`w-full bg-gradient-to-r ${gradientClass} border-b`}
          role="status"
          aria-live="polite"
        >
          <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-3 flex items-center gap-3">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.25, ease: 'easeOut' }}
              className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full ${iconBgClass}`}
            >
              <StatusIcon size={16} strokeWidth={2.2} aria-hidden="true" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.25, ease: 'easeOut' }}
              className="flex items-center gap-2 flex-1 min-w-0"
            >
              <span
                data-imagine-id="backup-status-banner-label"
                className={`text-sm font-semibold font-inter tracking-tight ${labelClass}`}
              >
                {status.label}
              </span>
              <span className={`hidden sm:inline-block w-1 h-1 rounded-full ${dotClass} opacity-60`} aria-hidden="true" />
              <span
                data-imagine-id="backup-status-banner-detail"
                className={`hidden sm:inline text-xs font-inter ${detailClass} truncate`}
              >
                {status.detail}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.2 }}
              className="flex-shrink-0 flex items-center gap-2"
            >
              <span
                data-imagine-id="backup-status-banner-icon-label"
                className={`hidden md:flex items-center gap-1 text-xs font-inter font-medium ${detailClass} opacity-70`}
              >
                <DatabaseBackup size={13} strokeWidth={2} aria-hidden="true" />
                Hostel Backup
              </span>
              <button
                onClick={() => setDismissed(true)}
                aria-label="Dismiss backup status banner"
                data-imagine-id="backup-status-banner-dismiss"
                className={`flex items-center justify-center w-7 h-7 rounded-full transition-colors duration-150 ${dismissClass} cursor-pointer`}
              >
                <X size={14} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          <div className="sm:hidden max-w-screen-xl mx-auto px-4 pb-2">
            <span
              data-imagine-id="backup-status-banner-detail-mobile"
              className={`text-xs font-inter ${detailClass}`}
            >
              {status.detail}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
