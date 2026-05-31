import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Footer() {
  const ShieldIcon = Icons['Shield'] || Icons['HelpCircle'];
  const MailIcon = Icons['Mail'] || Icons['HelpCircle'];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white border-t border-gray-100 mt-auto"
    >
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            data-imagine-id="footer-brand"
            className="text-sm font-semibold tracking-tight text-gray-700"
            style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
          >
            pulse-wave-momentum
          </span>
          <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
          <span
            data-imagine-id="footer-copyright"
            className="text-xs text-gray-400"
            style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
          >
            © {new Date().getFullYear()} Hostel Attendance System. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-5">
          <motion.a
            href="/privacy"
            whileHover={{ color: '#1976D2' }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#1976D2] transition-colors"
            data-imagine-id="footer-privacy-link"
          >
            <ShieldIcon size={13} />
            <span data-imagine-id="footer-privacy-label">Privacy Policy</span>
          </motion.a>
          <span className="w-px h-3 bg-gray-200 inline-block" />
          <motion.a
            href="/contact"
            whileHover={{ color: '#1976D2' }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#1976D2] transition-colors"
            data-imagine-id="footer-contact-link"
          >
            <MailIcon size={13} />
            <span data-imagine-id="footer-contact-label">Contact</span>
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
}
