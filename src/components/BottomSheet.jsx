import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function BottomSheet({ isOpen, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-end overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Bottom sheet'}
        >
          {/* Dimmed Backdrop */}
          <motion.button
            type="button"
            aria-label="Close sheet"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-[#0F172A]/45 backdrop-blur-[1.5px]"
          />

          {/* Swipe-to-dismiss Rounded Sheet Surface */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 360, mass: 0.9 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 420) {
                onClose();
              }
            }}
            className="relative z-10 flex max-h-[85%] flex-col rounded-t-3xl bg-white shadow-[0_-12px_40px_rgba(15,23,42,0.2)]"
          >
            {/* Drag Handle */}
            <div className="cursor-grab pb-1 pt-2.5 active:cursor-grabbing">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-300" />
            </div>

            {(title || subtitle) && (
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 pb-3.5 pt-2">
                <div>
                  {title && (
                    <h2 className="text-base font-bold tracking-tight text-[#0F172A]">
                      {title}
                    </h2>
                  )}
                  {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="tap-feedback flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-7 pt-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
