import { Bell, ChevronDown } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { VEHICLE_SIZES } from '../data/servicesData';
import VehicleSilhouette from './ui/VehicleSilhouette';

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function AppTopBar({ onOpenVehicleSheet, onOpenNotifications }) {
  const { selectedVehicleSize, upcomingCount } = useBooking();
  const currentSize =
    VEHICLE_SIZES.find((v) => v.id === selectedVehicleSize) || VEHICLE_SIZES[0];

  return (
    <header className="z-30 flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-4 select-none">
      {/* Left Brand Mark + Greeting */}
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F172A]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M5 7l7 11 7-11h-3.6L12 12.8 8.6 7H5z" fill="#0284C7" />
            <path d="M7.5 5h9" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-bold leading-tight tracking-tight text-[#0F172A]">
            {getTimeGreeting()}, Driver
          </p>
          <p className="flex items-center gap-1 truncate text-[10.5px] font-medium text-slate-500">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Indiranagar Studio • Open till 8 PM</span>
          </p>
        </div>
      </div>

      {/* Right Vehicle Chip + Bell */}
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onOpenVehicleSheet}
          aria-label="Switch vehicle size"
          className="tap-feedback inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F6F8] px-2.5 text-[11.5px] font-bold text-[#0F172A] hover:border-slate-300"
        >
          <VehicleSilhouette type={currentSize.id} className="h-3.5 w-6 text-[#0284C7]" />
          <span>{currentSize.shortLabel}</span>
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Open notifications"
          className="tap-feedback relative flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50"
        >
          <Bell className="h-4 w-4" />
          <span
            className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full ring-2 ring-white ${
              upcomingCount > 0 ? 'bg-[#0284C7]' : 'bg-[#D97706]'
            }`}
          />
        </button>
      </div>
    </header>
  );
}
