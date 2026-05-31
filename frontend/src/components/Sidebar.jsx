import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Sidebar — collapsible left navigation.
 * Props: links ([{label, href, icon}]), activeHref (str), open (bool), onClose (fn)
 */
export default function Sidebar({ links = [], activeHref, open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.nav
            key="sidebar"
            className="fixed left-0 top-0 h-full z-50 w-64 bg-white border-r border-gray-100 shadow-[0_4px_16px_rgb(0_0_0_/_9%)] flex flex-col"
            initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ fontFamily: 'Inter, Roboto, sans-serif' }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <span className="font-semibold text-gray-900 text-base">Menu</span>
              <button onClick={onClose} className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 transition-colors" aria-label="Close sidebar">✕</button>
            </div>
            <ul className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
              {links.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      className={[
                        'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[#1976D2] text-white'
                          : 'text-gray-600 hover:bg-[#1976D2]/10 hover:text-[#1976D2]',
                      ].join(' ')}
                    >
                      {link.icon && <span className="text-base">{link.icon}</span>}
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
