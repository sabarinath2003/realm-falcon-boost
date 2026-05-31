import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEPARTMENTS = [
  'Computer Science',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Electronics & Communication',
  'Information Technology',
  'Chemical Engineering',
  'Biotechnology',
  'Mathematics',
  'Physics',
];

const ROOMS = Array.from({ length: 62 }, (_, i) => i + 1);
const YEARS = [1, 2, 3, 4];

const INITIAL_FORM = { roomNo: '', name: '', year: '', department: '' };
const INITIAL_ERRORS = { roomNo: '', name: '', year: '', department: '' };

const XIcon = Icons['X'] || Icons['HelpCircle'];
const UserPlusIcon = Icons['UserPlus'] || Icons['HelpCircle'];
const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

export default function StudentFormModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const resetAll = useCallback(() => {
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
    setLoading(false);
    setSuccess(false);
  }, []);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(resetAll, 300);
      return () => clearTimeout(t);
    }
  }, [open, resetAll]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const validate = () => {
    const next = { roomNo: '', name: '', year: '', department: '' };
    let valid = true;
    if (!form.roomNo) { next.roomNo = 'Room number is required.'; valid = false; }
    if (!form.name.trim()) { next.name = 'Student name is required.'; valid = false; }
    else if (form.name.trim().length < 2) { next.name = 'Name must be at least 2 characters.'; valid = false; }
    if (!form.year) { next.year = 'Year is required.'; valid = false; }
    if (!form.department.trim()) { next.department = 'Department is required.'; valid = false; }
    setErrors(next);
    return valid;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);
    setSuccess(true);
    onSubmit?.({
      roomNo: Number(form.roomNo),
      name: form.name.trim(),
      year: Number(form.year),
      department: form.department.trim(),
    });
    await new Promise((res) => setTimeout(res, 800));
    onClose?.();
  };

  const inputBase =
    'w-full rounded-lg border bg-white px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-400';
  const inputError = 'border-red-400 focus:ring-red-400 focus:border-red-400 bg-red-50';
  const inputNormal = 'border-slate-200';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-2xl flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <UserPlusIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2
                    data-imagine-id="studentformmodal-title"
                    className="text-lg font-semibold text-slate-900 leading-tight"
                  >
                    Add Student
                  </h2>
                  <p
                    data-imagine-id="studentformmodal-subtitle"
                    className="text-xs text-slate-500 mt-0.5"
                  >
                    Manually add a student to the hostel roster
                  </p>
                </div>
              </div>
              <button
                data-imagine-id="studentformmodal-close-btn"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors duration-150"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="px-8 py-6 flex-1 overflow-y-auto">
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-6 flex items-center gap-3 rounded-xl bg-green-50 border border-green-200 px-4 py-3"
                  >
                    <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0" />
                    <p
                      data-imagine-id="studentformmodal-success-msg"
                      className="text-sm font-medium text-green-700"
                    >
                      Student added successfully!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="space-y-5"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.07 } },
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { ease: 'easeOut', duration: 0.22 } },
                  }}
                >
                  <label
                    data-imagine-id="studentformmodal-room-label"
                    className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
                    htmlFor="room-no"
                  >
                    Room Number
                  </label>
                  <select
                    id="room-no"
                    aria-label="Room Number"
                    value={form.roomNo}
                    onChange={(e) => handleChange('roomNo', e.currentTarget.value)}
                    className={`${inputBase} ${errors.roomNo ? inputError : inputNormal} appearance-none cursor-pointer`}
                  >
                    <option value="">Select room (1–62)</option>
                    {ROOMS.map((r) => (
                      <option key={r} value={r}>
                        Room {r}
                      </option>
                    ))}
                  </select>
                  {errors.roomNo && (
                    <p
                      data-imagine-id="studentformmodal-room-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                    >
                      <AlertCircleIcon className="w-3.5 h-3.5" />
                      {errors.roomNo}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { ease: 'easeOut', duration: 0.22 } },
                  }}
                >
                  <label
                    data-imagine-id="studentformmodal-name-label"
                    className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
                    htmlFor="student-name"
                  >
                    Student Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    aria-label="Student Name"
                    placeholder="e.g. Arjun Sharma"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.currentTarget.value)}
                    className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                  />
                  {errors.name && (
                    <p
                      data-imagine-id="studentformmodal-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                    >
                      <AlertCircleIcon className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { ease: 'easeOut', duration: 0.22 } },
                  }}
                >
                  <label
                    data-imagine-id="studentformmodal-year-label"
                    className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
                    htmlFor="student-year"
                  >
                    Year
                  </label>
                  <select
                    id="student-year"
                    aria-label="Year"
                    value={form.year}
                    onChange={(e) => handleChange('year', e.currentTarget.value)}
                    className={`${inputBase} ${errors.year ? inputError : inputNormal} appearance-none cursor-pointer`}
                  >
                    <option value="">Select year</option>
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        Year {y}
                      </option>
                    ))}
                  </select>
                  {errors.year && (
                    <p
                      data-imagine-id="studentformmodal-year-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                    >
                      <AlertCircleIcon className="w-3.5 h-3.5" />
                      {errors.year}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { ease: 'easeOut', duration: 0.22 } },
                  }}
                >
                  <label
                    data-imagine-id="studentformmodal-dept-label"
                    className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5"
                    htmlFor="student-dept"
                  >
                    Department
                  </label>
                  <input
                    id="student-dept"
                    type="text"
                    aria-label="Department"
                    placeholder="e.g. Computer Science"
                    list="dept-suggestions"
                    value={form.department}
                    onChange={(e) => handleChange('department', e.currentTarget.value)}
                    className={`${inputBase} ${errors.department ? inputError : inputNormal}`}
                  />
                  <datalist id="dept-suggestions">
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                  {errors.department && (
                    <p
                      data-imagine-id="studentformmodal-dept-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                    >
                      <AlertCircleIcon className="w-3.5 h-3.5" />
                      {errors.department}
                    </p>
                  )}
                </motion.div>
              </motion.div>
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-3 px-8 py-5 bg-white border-t border-slate-100">
              <button
                data-imagine-id="studentformmodal-cancel-btn"
                onClick={onClose}
                disabled={loading}
                className="px-6 py-2.5 rounded-lg text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <motion.button
                data-imagine-id="studentformmodal-submit-btn"
                onClick={handleSubmit}
                disabled={loading || success}
                whileHover={{ scale: loading || success ? 1 : 1.02 }}
                whileTap={{ scale: loading || success ? 1 : 0.98 }}
                className="flex items-center gap-2 px-7 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-150 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <LoaderIcon className="w-4 h-4 animate-spin" />
                    <span data-imagine-id="studentformmodal-loading-text">Adding...</span>
                  </>
                ) : success ? (
                  <>
                    <CheckCircleIcon className="w-4 h-4" />
                    <span data-imagine-id="studentformmodal-added-text">Added!</span>
                  </>
                ) : (
                  <>
                    <UserPlusIcon className="w-4 h-4" />
                    <span data-imagine-id="studentformmodal-add-text">Add Student</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
