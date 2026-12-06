import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarCheck, Crown, Home, Sparkles } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: Sparkles },
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/membership', label: 'Club', icon: Crown },
];

export default function BottomNavBar() {
  const { upcomingCount } = useBooking();

  return (
    <nav
      aria-label="App navigation"
      className="z-30 flex shrink-0 flex-col border-t border-slate-200 bg-white pt-1.5 select-none"
    >
      <div className="flex h-[54px] items-center justify-around px-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className="tap-feedback flex min-w-[68px] flex-col items-center justify-center gap-1"
            >
              {({ isActive }) => (
                <>
                  <div className="relative flex h-7 w-14 items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="m3-nav-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#E0F2FE]"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-[18px] w-[18px] transition-colors ${
                        isActive ? 'stroke-[2.3] text-[#0284C7]' : 'stroke-[1.9] text-slate-500'
                      }`}
                    />
                    {tab.to === '/bookings' && upcomingCount > 0 && (
                      <span className="tabular-nums absolute right-2.5 -top-0.5 z-20 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#0284C7] px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white">
                        {upcomingCount}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10.5px] leading-none transition-colors ${
                      isActive ? 'font-bold text-[#0284C7]' : 'font-medium text-slate-500'
                    }`}
                  >
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Subtle Native Gesture Pill */}
      <div className="pb-1.5 pt-0.5">
        <div className="mx-auto h-1 w-24 rounded-full bg-slate-900/15" />
      </div>
    </nav>
  );
}
