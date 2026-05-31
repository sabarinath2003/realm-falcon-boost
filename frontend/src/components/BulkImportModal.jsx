import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const UploadIcon = Icons['Upload'] || Icons['HelpCircle'];
const FileSpreadsheetIcon = Icons['FileSpreadsheet'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
const AlertTriangleIcon = Icons['AlertTriangle'] || Icons['HelpCircle'];
const FileIcon = Icons['File'] || Icons['HelpCircle'];
const Trash2Icon = Icons['Trash2'] || Icons['HelpCircle'];
const DownloadIcon = Icons['Download'] || Icons['HelpCircle'];

const PREVIEW_COLUMNS = ['Room No.', 'Student Name', 'Roll Number', 'Course', 'Contact'];

const MOCK_PREVIEW_ROWS = [
  { room: '101', name: 'Arjun Sharma', roll: 'CS2201', course: 'B.Tech CSE', contact: '9876543210' },
  { room: '204', name: 'Priya Mehta', roll: 'EC2305', course: 'B.Tech ECE', contact: '9123456789' },
  { room: '312', name: 'Rahul Verma', roll: 'ME2108', course: 'B.Tech ME', contact: '9988776655' },
];

const MOCK_ROW_ERRORS = [
  { row: 5, type: 'error', message: 'Missing Roll Number in row 5.' },
  { row: 9, type: 'warning', message: 'Room 412 does not exist in the hostel roster.' },
];

export default function BulkImportModal({ open, onClose, onImport }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [previewReady, setPreviewReady] = useState(false);
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setFile(null);
      setPreviewReady(false);
      setImporting(false);
      setStatus(null);
      setDragActive(false);
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const acceptFile = useCallback((incoming) => {
    if (!incoming) return;
    const valid = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/csv'];
    const ext = incoming.name?.split('.')?.pop()?.toLowerCase();
    if (!valid.includes(incoming.type) && !['xlsx', 'xls', 'csv'].includes(ext)) {
      setStatus({ type: 'error', message: 'Invalid file type. Please upload .xlsx, .xls, or .csv.' });
      return;
    }
    setFile(incoming);
    setStatus(null);
    setPreviewReady(false);
    setTimeout(() => setPreviewReady(true), 600);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragActive(false);
    const dropped = e.dataTransfer?.files?.[0];
    acceptFile(dropped);
  }, [acceptFile]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleFileInput = (e) => {
    const selected = e.currentTarget.files?.[0];
    acceptFile(selected);
  };

  const handleImport = async () => {
    if (!file) return;
    setImporting(true);
    setStatus(null);
    await new Promise((res) => setTimeout(res, 1800));
    const hasErrors = MOCK_ROW_ERRORS.some((r) => r.type === 'error');
    if (hasErrors) {
      setStatus({ type: 'error', message: 'Import failed: fix the errors below and re-upload.' });
      setImporting(false);
      return;
    }
    setStatus({ type: 'success', message: `${MOCK_PREVIEW_ROWS.length} students imported successfully.` });
    setImporting(false);
    onImport?.(MOCK_PREVIEW_ROWS);
    setTimeout(() => onClose?.(), 1400);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewReady(false);
    setStatus(null);
  };

  const formatBytes = (bytes) => {
    if (!bytes) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between px-8 pt-8 pb-5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                  <FileSpreadsheetIcon size={18} className="text-blue-600" />
                </div>
                <div>
                  <h2 data-imagine-id="bulkimportmodal-title" className="text-base font-semibold text-slate-800 leading-tight font-inter">Bulk Import Students</h2>
                  <p data-imagine-id="bulkimportmodal-subtitle" className="text-xs text-slate-400 mt-0.5 font-inter">Upload an Excel or CSV file to import multiple students at once.</p>
                </div>
              </div>
              <button
                data-imagine-id="bulkimportmodal-close-btn"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <XIcon size={16} />
              </button>
            </div>

            <div className="px-8 pt-6 pb-8 flex flex-col gap-5 overflow-y-auto max-h-[75vh]">

              <AnimatePresence mode="wait">
                {status && (
                  <motion.div
                    key={status.type}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-3 rounded-xl px-4 py-3 text-sm font-inter ${
                      status.type === 'success'
                        ? 'bg-green-50 border border-green-200 text-green-700'
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}
                  >
                    {status.type === 'success'
                      ? <CheckCircleIcon size={16} className="mt-0.5 shrink-0" />
                      : <AlertCircleIcon size={16} className="mt-0.5 shrink-0" />}
                    <span data-imagine-id="bulkimportmodal-status-message">{status?.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <p data-imagine-id="bulkimportmodal-accepted-label" className="text-xs font-medium text-slate-500 mb-2 font-inter uppercase tracking-wide">Accepted formats: .xlsx, .xls, .csv</p>
                <motion.div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => !file && fileInputRef.current?.click()}
                  animate={{
                    borderColor: dragActive ? '#1976D2' : file ? '#4CAF50' : '#CBD5E1',
                    backgroundColor: dragActive ? '#EFF6FF' : file ? '#F0FDF4' : '#F8FAFC',
                  }}
                  transition={{ duration: 0.18 }}
                  className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed py-10 px-6 cursor-pointer select-none transition-shadow ${
                    file ? 'cursor-default' : 'hover:border-blue-400 hover:bg-blue-50'
                  }`}
                  aria-label="Drop zone for Excel or CSV file"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    className="hidden"
                    onChange={handleFileInput}
                    aria-label="File input"
                  />

                  <AnimatePresence mode="wait">
                    {!file ? (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-col items-center gap-3"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
                          <UploadIcon size={26} className="text-blue-500" />
                        </div>
                        <div className="text-center">
                          <p data-imagine-id="bulkimportmodal-dropzone-primary" className="text-sm font-semibold text-slate-700 font-inter">Drag & drop your file here</p>
                          <p data-imagine-id="bulkimportmodal-dropzone-secondary" className="text-xs text-slate-400 mt-1 font-inter">or <span className="text-blue-500 underline underline-offset-2 cursor-pointer">browse to upload</span></p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="file"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center gap-4 w-full justify-center"
                      >
                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                          <FileIcon size={22} className="text-green-600" />
                        </div>
                        <div className="min-w-0">
                          <p data-imagine-id="bulkimportmodal-file-name" className="text-sm font-semibold text-slate-800 font-inter truncate max-w-xs">{file?.name}</p>
                          <p data-imagine-id="bulkimportmodal-file-size" className="text-xs text-slate-400 mt-0.5 font-inter">{formatBytes(file?.size)}</p>
                        </div>
                        <button
                          data-imagine-id="bulkimportmodal-remove-file-btn"
                          onClick={(e) => { e.stopPropagation(); handleRemoveFile(); }}
                          aria-label="Remove file"
                          className="ml-2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2Icon size={15} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              <AnimatePresence>
                {previewReady && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  >
                    <p data-imagine-id="bulkimportmodal-preview-label" className="text-xs font-medium text-slate-500 mb-2 font-inter uppercase tracking-wide">Preview — column mapping</p>
                    <div className="rounded-xl border border-slate-200 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-inter min-w-[480px]">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              {PREVIEW_COLUMNS.map((col, idx) => (
                                <th
                                  key={col}
                                  data-imagine-id={`bulkimportmodal-col-${idx}`}
                                  className="px-4 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap"
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {MOCK_PREVIEW_ROWS.map((row, i) => (
                              <motion.tr
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.07, duration: 0.18 }}
                                className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors"
                              >
                                <td data-imagine-id={`bulkimportmodal-row-${i}-room`} className="px-4 py-2.5 text-slate-700 font-medium">{row?.room}</td>
                                <td data-imagine-id={`bulkimportmodal-row-${i}-name`} className="px-4 py-2.5 text-slate-700">{row?.name}</td>
                                <td data-imagine-id={`bulkimportmodal-row-${i}-roll`} className="px-4 py-2.5 text-slate-500">{row?.roll}</td>
                                <td data-imagine-id={`bulkimportmodal-row-${i}-course`} className="px-4 py-2.5 text-slate-500">{row?.course}</td>
                                <td data-imagine-id={`bulkimportmodal-row-${i}-contact`} className="px-4 py-2.5 text-slate-500">{row?.contact}</td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {MOCK_ROW_ERRORS.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.22, duration: 0.2 }}
                        className="mt-3 flex flex-col gap-2"
                      >
                        {MOCK_ROW_ERRORS.map((err, i) => (
                          <div
                            key={i}
                            className={`flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-inter ${
                              err.type === 'error'
                                ? 'bg-red-50 border border-red-200 text-red-700'
                                : 'bg-amber-50 border border-amber-200 text-amber-700'
                            }`}
                          >
                            {err.type === 'error'
                              ? <AlertCircleIcon size={13} className="mt-0.5 shrink-0" />
                              : <AlertTriangleIcon size={13} className="mt-0.5 shrink-0" />}
                            <span data-imagine-id={`bulkimportmodal-row-error-${i}`}>
                              <span className="font-semibold">Row {err?.row}:</span> {err?.message}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-1 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <a
                  href="#"
                  data-imagine-id="bulkimportmodal-template-link"
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-inter font-medium transition-colors"
                  aria-label="Download template"
                >
                  <DownloadIcon size={13} />
                  <span>Download template</span>
                </a>

                <div className="flex items-center gap-3">
                  <button
                    data-imagine-id="bulkimportmodal-cancel-btn"
                    onClick={onClose}
                    disabled={importing}
                    className="px-6 py-2.5 rounded-xl text-sm font-semibold font-inter text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <motion.button
                    data-imagine-id="bulkimportmodal-import-btn"
                    onClick={handleImport}
                    disabled={!file || importing}
                    whileTap={{ scale: 0.97 }}
                    className="px-7 py-2.5 rounded-xl text-sm font-semibold font-inter text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 shadow-sm"
                    aria-label="Import students"
                  >
                    {importing ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                          className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span>Importing…</span>
                      </>
                    ) : (
                      <>
                        <UploadIcon size={14} />
                        <span>Import</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
