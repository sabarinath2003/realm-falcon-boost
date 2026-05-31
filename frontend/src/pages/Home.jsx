import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AttendanceSummaryStrip from '../components/AttendanceSummaryStrip';
import BackupStatusBanner from '../components/BackupStatusBanner';
import RoomAttendanceGrid from '../components/RoomAttendanceGrid';
import AttendanceActionBar from '../components/AttendanceActionBar';
import StudentFormModal from '../components/StudentFormModal';
import BulkImportModal from '../components/BulkImportModal';
import LoginModal from '../components/LoginModal';
import SignupModal from '../components/SignupModal';
import * as Icons from 'lucide-react';

const UserPlusIcon = Icons['UserPlus'] || Icons['HelpCircle'];
const UploadIcon = Icons['Upload'] || Icons['HelpCircle'];
const CheckCircle2Icon = Icons['CheckCircle2'] || Icons['HelpCircle'];
const AlertTriangleIcon = Icons['AlertTriangle'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];

const LAST_BACKUP_DATE = new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString();

const INITIAL_SUMMARY = {
  total_students: 186,
  present_count: 141,
  absent_count: 45,
  last_backup_date: LAST_BACKUP_DATE,
};

const TODAY = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function Home() {
  const [user, setUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [studentFormOpen, setStudentFormOpen] = useState(false);
  const [bulkImportOpen, setBulkImportOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isBackupLoading, setIsBackupLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [summary, setSummary] = useState(INITIAL_SUMMARY);
  const [backupBannerVisible, setBackupBannerVisible] = useState(true);

  const showToast = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
    setTimeout(() => setToast(null), 3800);
  }, []);

  const handleLogin = useCallback((data) => {
    setUser({ name: data?.email?.split('@')?.[0] || 'Admin', email: data?.email });
    showToast('success', 'Signed in successfully. Welcome back!');
  }, [showToast]);

  const handleSignup = useCallback((data) => {
    setUser({ name: data?.name || data?.email?.split('@')?.[0] || 'Admin', email: data?.email });
    showToast('success', 'Account created! You are now signed in.');
  }, [showToast]);

  const handleLogout = useCallback(() => {
    setUser(null);
    showToast('success', 'Logged out successfully.');
  }, [showToast]);

  const handleSave = useCallback(async () => {
    if (isSaving || isBackupLoading) return;
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1400));
    setIsSaving(false);
    showToast('success', 'Attendance saved successfully.');
  }, [isSaving, isBackupLoading, showToast]);

  const handleBackup = useCallback(async () => {
    if (isSaving || isBackupLoading) return;
    setIsBackupLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    const success = Math.random() > 0.15;
    setIsBackupLoading(false);
    if (success) {
      const now = new Date().toISOString();
      setSummary((prev) => ({ ...prev, last_backup_date: now }));
      showToast('success', 'Backup completed successfully.');
    } else {
      showToast('error', 'Backup failed. Please try again.');
    }
  }, [isSaving, isBackupLoading, showToast]);

  const handleStudentSubmit = useCallback((data) => {
    setSummary((prev) => ({
      ...prev,
      total_students: prev.total_students + 1,
      present_count: prev.present_count + 1,
    }));
    showToast('success', `Student "${data?.name}" added to Room ${data?.roomNo}.`);
  }, [showToast]);

  const handleBulkImport = useCallback((rows) => {
    setSummary((prev) => ({
      ...prev,
      total_students: prev.total_students + (rows?.length || 0),
      present_count: prev.present_count + (rows?.length || 0),
    }));
    showToast('success', `${rows?.length || 0} students imported successfully.`);
  }, [showToast]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLoginOpen(false);
        setSignupOpen(false);
        setStudentFormOpen(false);
        setBulkImportOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-inter">
      <Header
        user={user}
        onLoginClick={() => setLoginOpen(true)}
        onSignupClick={() => setSignupOpen(true)}
        onLogout={handleLogout}
      />

      <BackupStatusBanner
        last_backup_date={summary?.last_backup_date}
        show={backupBannerVisible}
      />

      <AttendanceSummaryStrip
        today={TODAY}
        total_students={summary?.total_students}
        present_count={summary?.present_count}
        absent_count={summary?.absent_count}
        last_backup_date={summary?.last_backup_date
          ? new Date(summary.last_backup_date).toLocaleDateString('en-GB', { dateStyle: 'medium' })
          : 'Never'}
      />

      {user && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="max-w-screen-xl mx-auto w-full px-4 md:px-8 pt-6 flex flex-wrap items-center gap-3"
        >
          <motion.button
            data-imagine-id="home-add-student-btn"
            onClick={() => setStudentFormOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#1976D2] shadow-sm hover:bg-blue-700 transition-colors duration-150"
            aria-label="Add student"
          >
            <UserPlusIcon size={15} />
            <span data-imagine-id="home-add-student-label">Add Student</span>
          </motion.button>
          <motion.button
            data-imagine-id="home-bulk-import-btn"
            onClick={() => setBulkImportOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-gray-700 bg-white border border-gray-200 shadow-sm hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50 transition-colors duration-150"
            aria-label="Bulk import students"
          >
            <UploadIcon size={15} />
            <span data-imagine-id="home-bulk-import-label">Bulk Import</span>
          </motion.button>
        </motion.div>
      )}

      <main className="flex-1">
        <RoomAttendanceGrid />
      </main>

      {user && (
        <AttendanceActionBar
          onSave={handleSave}
          onBackup={handleBackup}
          isSaving={isSaving}
          isBackupLoading={isBackupLoading}
        />
      )}

      <Footer />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSubmit={handleLogin}
      />

      <SignupModal
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        onSubmit={handleSignup}
      />

      <StudentFormModal
        open={studentFormOpen}
        onClose={() => setStudentFormOpen(false)}
        onSubmit={handleStudentSubmit}
      />

      <BulkImportModal
        open={bulkImportOpen}
        onClose={() => setBulkImportOpen(false)}
        onImport={handleBulkImport}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast?.id}
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-5 py-3 rounded-2xl shadow-lg border text-sm font-semibold font-inter max-w-sm w-full"
            style={{
              background: toast?.type === 'success' ? '#f0fdf4' : '#fff1f2',
              borderColor: toast?.type === 'success' ? '#bbf7d0' : '#fecdd3',
              color: toast?.type === 'success' ? '#166534' : '#991b1b',
            }}
            role="status"
            aria-live="polite"
          >
            {toast?.type === 'success'
              ? <CheckCircle2Icon size={17} className="text-green-500 shrink-0" />
              : <AlertTriangleIcon size={17} className="text-red-400 shrink-0" />}
            <span data-imagine-id="home-toast-message" className="flex-1 leading-snug">{toast?.message}</span>
            <button
              onClick={() => setToast(null)}
              className="ml-1 p-1 rounded-lg hover:bg-black/5 transition-colors"
              aria-label="Dismiss notification"
            >
              <XIcon size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
