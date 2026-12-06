import { CalendarCheck, CloudRain, Radio, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomSheet from './BottomSheet';
import { useBooking } from '../context/BookingContext';
import { formatDisplayDate } from '../data/servicesData';

export default function NotificationsSheet({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { bookings } = useBooking();
  const upcoming = bookings.find((b) => b.status === 'Confirmed');

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Studio Alerts"
      subtitle="Live Indiranagar bay telemetry & updates"
    >
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F6F8] p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-amber-700">
              <Radio className="h-3 w-3" />
              <span>Bay 1 Studio</span>
            </div>
            <p className="mt-1 text-xs font-bold text-[#0F172A]">Washing (18m left)</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Bay 2 Studio</span>
            </div>
            <p className="tabular-nums mt-1 text-xs font-bold text-[#0F172A]">Open at 2:30 PM</p>
          </div>
        </div>

        {upcoming && (
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/bookings');
            }}
            className="tap-feedback flex w-full items-start gap-3 rounded-2xl border border-[#0284C7]/25 bg-[#E0F2FE]/45 p-3.5 text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284C7] text-white">
              <CalendarCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0F172A]">
                Upcoming: #{upcoming.id} • {upcoming.packageName}
              </p>
              <p className="tabular-nums mt-0.5 text-xs text-slate-600">
                {formatDisplayDate(upcoming.date)} at {upcoming.timeSlot}
              </p>
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            onClose();
            navigate('/book');
          }}
          className="tap-feedback flex w-full items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#0F172A]">Doorstep Van • 2 Slots Left Today</p>
            <p className="mt-0.5 text-xs text-slate-500">
              RO-water mobile unit covering Indiranagar, Koramangala &amp; HSR.
            </p>
          </div>
        </button>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F4F6F8] p-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200/70 text-[#0F172A]">
            <CloudRain className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#0F172A]">48-Hour Monsoon Rain Guarantee</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Complimentary foam rinse if rain hits within 48 hrs of any wash.
            </p>
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
