import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShieldAlt, FaTimes, FaChartBar, FaCookieBite, FaUserShield, FaExternalLinkAlt } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

export const PrivacyModal = ({ isOpen, onClose }) => {
  const { isDark } = useTheme();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className={`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden z-10 ${
            isDark
              ? 'bg-[#111116]/95 border-white/10 shadow-purple-950/40 text-gray-200'
              : 'bg-white/95 border-emerald-900/10 shadow-2xl text-slate-800'
          }`}
        >
          {/* Header */}
          <div className={`flex items-center justify-between px-6 py-4 border-b shrink-0 ${
            isDark ? 'border-white/10 bg-white/[0.02]' : 'border-black/5 bg-black/[0.02]'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-lg border border-emerald-500/20">
                <FaShieldAlt />
              </div>
              <div>
                <h3 className="font-lexa font-bold text-base sm:text-lg leading-tight flex items-center gap-2">
                  Privacy & Data Transparency
                </h3>
                <p className="font-mono text-xs opacity-60">DPDP Act (India) & Global Compliance Notice</p>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Privacy Modal"
              className={`p-2 rounded-xl transition-all duration-200 active:scale-95 ${
                isDark ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-black/5 text-gray-500 hover:text-black'
              }`}
            >
              <FaTimes size={16} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 overflow-y-auto space-y-5 text-sm leading-relaxed font-sans">
            <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
              isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}>
              <p className="font-medium">
                <strong>Summary:</strong> This portfolio is a non-commercial personal website built to showcase engineering work. No personal data is ever sold, leased, or used for advertising.
              </p>
            </div>

            {/* Section 1: Microsoft Clarity */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-lexa font-bold text-sm sm:text-base text-current">
                <FaChartBar className="text-emerald-400" />
                <h4>1. Microsoft Clarity & UX Analytics</h4>
              </div>
              <p className="opacity-80 text-xs sm:text-sm">
                We partner with <strong>Microsoft Clarity</strong> to capture how you interact with this portfolio through behavioral metrics, heatmaps, and session replay to improve interface design, responsiveness, and user experience.
              </p>
              <p className="opacity-80 text-xs sm:text-sm">
                Website usage data is captured using first and third-party cookies and other tracking technologies to determine the popularity of sections and pages. All sensitive input fields and text are masked by default by Clarity. For more information about how Microsoft collects and uses your data, visit the{' '}
                <a
                  href="https://privacy.microsoft.com/en-us/privacystatement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                >
                  Microsoft Privacy Statement <FaExternalLinkAlt size={10} />
                </a>.
              </p>
            </div>

            {/* Section 2: Contact Form */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-lexa font-bold text-sm sm:text-base text-current">
                <FaUserShield className="text-purple-400" />
                <h4>2. Contact Information & Inquiries</h4>
              </div>
              <p className="opacity-80 text-xs sm:text-sm">
                When you submit the contact form, you voluntarily provide your name, email address, and message. This data is used solely to respond to your inquiry or discuss collaboration opportunities and is never shared with third parties.
              </p>
            </div>

            {/* Section 3: Cookies & Storage */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-lexa font-bold text-sm sm:text-base text-current">
                <FaCookieBite className="text-amber-400" />
                <h4>3. Local Preferences & Cookies</h4>
              </div>
              <p className="opacity-80 text-xs sm:text-sm">
                We store basic functional preferences (such as your chosen theme mode and whether you have visited before) in your browser’s local storage. You can clear your browser cookies and storage at any time via your browser settings.
              </p>
            </div>

            {/* Section 4: Indian DPDP Act Compliance */}
            <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
              isDark ? 'bg-white/[0.03] border-white/10' : 'bg-gray-50 border-gray-200 text-gray-700'
            }`}>
              <h5 className="font-semibold font-mono uppercase tracking-wider text-[11px] text-emerald-400">
                Indian Digital Personal Data Protection (DPDP) Act Compliance
              </h5>
              <p className="opacity-80">
                In compliance with the Digital Personal Data Protection Act (DPDPA), you retain the right to request access to or deletion of any correspondence sent through this website. For any privacy questions or data requests, contact Vikash Gupta directly via the Contact page or email.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className={`px-6 py-3.5 border-t flex items-center justify-between shrink-0 text-xs ${
            isDark ? 'border-white/10 bg-white/[0.02]' : 'border-black/5 bg-black/[0.02]'
          }`}>
            <span className="font-mono opacity-50">Last Updated: Nov 2026</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const PrivacyBanner = ({ onOpenPolicy }) => {
  const { isDark } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const acknowledged = localStorage.getItem('vk_privacy_ack');
    if (!acknowledged) {
      // Short delay so it slides in smoothly after page loads
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('vk_privacy_ack', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-[850]"
      >
        <div
          className={`p-4 rounded-2xl border shadow-2xl backdrop-blur-xl flex flex-col gap-3 ${
            isDark
              ? 'bg-[#111116]/90 border-white/15 text-gray-200 shadow-black/60'
              : 'bg-white/95 border-emerald-900/10 text-slate-800 shadow-xl'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-sm shrink-0 mt-0.5 border border-emerald-500/20">
              <FaShieldAlt />
            </div>
            <div className="flex-1 text-xs leading-relaxed">
              <p className="font-semibold text-current mb-0.5">Privacy & Analytics Notice</p>
              <p className="opacity-80">
                This site uses Microsoft Clarity to analyze user interactions and improve UX, adhering to DPDP (India) standards. No personal data is ever sold.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1 border-t border-current/10">
            <button
              onClick={onOpenPolicy}
              className={`text-xs underline hover:opacity-100 opacity-70 px-2 py-1 transition-opacity ${
                isDark ? 'text-gray-300' : 'text-slate-700'
              }`}
            >
              Learn More
            </button>
            <button
              onClick={handleAccept}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all active:scale-95"
            >
              Got it
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
