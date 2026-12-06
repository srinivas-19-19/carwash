import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

export default function SegmentedTabs({
  tabs,
  value,
  onChange,
  layoutId = 'segmented-pill',
  variant = 'dark',
  className = '',
}) {
  return (
    <div
      role="tablist"
      className={cn(
        'relative inline-flex w-full items-center rounded-2xl border border-slate-200 bg-white p-1 shadow-2xs',
        className
      )}
    >
      {tabs.map((tab) => {
        const active = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors duration-150 select-none',
              active
                ? 'text-white'
                : 'text-slate-600 hover:text-[#0F172A]'
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                className={cn(
                  'absolute inset-0 -z-10 rounded-xl shadow-xs',
                  variant === 'cobalt' ? 'bg-[#0284C7]' : 'bg-[#0F172A]'
                )}
              />
            )}
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={cn(
                  'tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none',
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-500'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
