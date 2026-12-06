import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Building2,
  Calendar,
  CalendarClock,
  Car,
  Check,
  Clock,
  QrCode,
  RotateCcw,
  Truck,
  XCircle,
} from 'lucide-react';
import BottomSheet from '../components/BottomSheet';
import SegmentedTabs from '../components/ui/SegmentedTabs';
import QrCheckInPass from '../components/ui/QrCheckInPass';
import { useBooking } from '../context/BookingContext';
import {
  SERVICE_LOCATIONS,
  STUDIO_INFO,
  TIME_SLOTS,
  formatDisplayDate,
  formatINR,
  getBookedSlotsForDate,
  getUpcomingDates,
} from '../data/servicesData';

const STATUS_STYLES = {
  Confirmed: 'bg-[#E0F2FE] text-[#0284C7]',
  Completed: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-slate-100 text-slate-500',
};

export default function BookingsPage() {
  const navigate = useNavigate();
  const { bookings, rescheduleBooking, cancelBooking, rebookReservation } = useBooking();

  const [activeSegment, setActiveSegment] = useState('upcoming');
  const [passTarget, setPassTarget] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleSlot, setRescheduleSlot] = useState('');
  const [rescheduleLocation, setRescheduleLocation] = useState('studio');
  const [cancelTarget, setCancelTarget] = useState(null);

  const upcomingDates = useMemo(() => getUpcomingDates(7), []);

  const upcomingBookings = useMemo(
    () => bookings.filter((b) => b.status === 'Confirmed'),
    [bookings]
  );
  const pastBookings = useMemo(
    () => bookings.filter((b) => b.status !== 'Confirmed'),
    [bookings]
  );

  const visibleBookings = activeSegment === 'upcoming' ? upcomingBookings : pastBookings;

  const openRescheduleSheet = (booking) => {
    const defaultDate = upcomingDates.some((d) => d.iso === booking.date)
      ? booking.date
      : upcomingDates[0].iso;
    const booked = getBookedSlotsForDate(defaultDate, booking.serviceLocation);
    const validSlot = booked.includes(booking.timeSlot)
      ? TIME_SLOTS.find((s) => !booked.includes(s)) || TIME_SLOTS[0]
      : booking.timeSlot;

    setRescheduleTarget(booking);
    setRescheduleDate(defaultDate);
    setRescheduleSlot(validSlot);
    setRescheduleLocation(booking.serviceLocation || 'studio');
  };

  const rescheduleBookedSlots = useMemo(
    () => getBookedSlotsForDate(rescheduleDate, rescheduleLocation),
    [rescheduleDate, rescheduleLocation]
  );

  const handleSaveReschedule = () => {
    if (!rescheduleTarget || !rescheduleDate || !rescheduleSlot) return;
    rescheduleBooking(rescheduleTarget.id, rescheduleDate, rescheduleSlot, rescheduleLocation);
    setRescheduleTarget(null);
  };

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelBooking(cancelTarget.id);
    setCancelTarget(null);
  };

  const handleRebook = (booking) => {
    rebookReservation(booking);
    navigate('/book');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="px-4 pb-6 pt-3.5"
    >
      <SegmentedTabs
        layoutId="bookings-segment-pill"
        value={activeSegment}
        onChange={setActiveSegment}
        tabs={[
          { id: 'upcoming', label: 'Upcoming', count: upcomingBookings.length },
          { id: 'past', label: 'Past', count: pastBookings.length },
        ]}
      />

      {visibleBookings.length === 0 ? (
        <div className="m3-card mt-5 rounded-2xl px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Calendar className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-base font-bold text-[#0F172A]">
            No {activeSegment} bookings
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {activeSegment === 'upcoming'
              ? 'Reserve an Indiranagar studio bay or doorstep van in 30 seconds.'
              : 'Completed and cancelled reservations will appear here.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="tap-feedback mt-5 inline-flex items-center justify-center rounded-xl bg-[#0284C7] px-5 py-2.5 text-xs font-bold text-white"
          >
            Schedule a Wash
          </button>
        </div>
      ) : (
        <div className="mt-3.5 space-y-3.5">
          {visibleBookings.map((booking) => {
            const LocationIcon = booking.serviceLocation === 'mobile' ? Truck : Building2;
            return (
              <motion.article
                layout
                key={booking.id}
                className="m3-card relative overflow-hidden rounded-2xl bg-white"
              >
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tabular-nums text-xs font-extrabold tracking-wide text-[#0F172A]">
                      #{booking.id}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {booking.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => setPassTarget(booking)}
                          className="tap-feedback inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F4F6F8] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F172A]"
                        >
                          <QrCode className="h-3 w-3 text-[#0284C7]" />
                          <span>Bay Pass</span>
                        </button>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          STATUS_STYLES[booking.status] || STATUS_STYLES.Confirmed
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-[15px] font-extrabold text-[#0F172A]">
                        {booking.packageName}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Car className="h-3.5 w-3.5 text-[#0284C7]" />
                        <span>{booking.vehicleModel}</span>
                      </p>
                    </div>
                    <span className="tabular-nums text-base font-extrabold text-[#0F172A]">
                      {formatINR(booking.totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Perforated Ticket Divider */}
                <div className="relative flex items-center">
                  <div className="-ml-2.5 h-5 w-5 shrink-0 rounded-full border border-slate-200 bg-[#F4F6F8]" />
                  <div className="w-full border-t border-dashed border-slate-200" />
                  <div className="-mr-2.5 h-5 w-5 shrink-0 rounded-full border border-slate-200 bg-[#F4F6F8]" />
                </div>

                <div className="p-4 pt-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl bg-[#F4F6F8] p-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Date &amp; Slot
                      </p>
                      <p className="tabular-nums mt-0.5 flex items-center gap-1 font-bold text-[#0F172A]">
                        <Clock className="h-3 w-3 text-[#0284C7]" />
                        <span>{formatDisplayDate(booking.date)}</span>
                      </p>
                      <p className="tabular-nums text-[11px] font-semibold text-[#0284C7]">
                        {booking.timeSlot} ({booking.durationText})
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F4F6F8] p-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 font-bold text-[#0F172A]">
                        <LocationIcon className="h-3 w-3 text-[#0284C7]" />
                        <span className="truncate">
                          {booking.serviceLocation === 'mobile' ? 'Doorstep Van' : 'Studio Bay'}
                        </span>
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {booking.addonNames?.length > 0
                          ? `+${booking.addonNames.length} add-on`
                          : 'Standard'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    {booking.status === 'Confirmed' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => openRescheduleSheet(booking)}
                          className="tap-feedback flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                        >
                          <CalendarClock className="h-3.5 w-3.5 text-[#0284C7]" />
                          <span>Reschedule</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCancelTarget(booking)}
                          className="tap-feedback flex h-10 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-xs font-bold text-rose-700"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Cancel</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRebook(booking)}
                        className="tap-feedback flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] text-xs font-bold text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>Rebook This Wash</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* QR Bay Check-In Pass Bottom Sheet */}
      <BottomSheet
        isOpen={Boolean(passTarget)}
        onClose={() => setPassTarget(null)}
        title={passTarget ? `Bay Check-In Pass • #${passTarget.id}` : ''}
        subtitle="Scan at Indiranagar bay kiosk or show your van tech"
      >
        {passTarget && (
          <div className="space-y-4 text-center">
            <div className="mx-auto inline-flex flex-col items-center rounded-3xl border border-slate-200 bg-[#F4F6F8] p-5">
              <QrCheckInPass code={passTarget.id} size={132} />
              <p className="tabular-nums mt-3 text-sm font-extrabold tracking-wider text-[#0F172A]">
                #{passTarget.id}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {passTarget.vehicleModel}
                {passTarget.licensePlate ? ` • ${passTarget.licensePlate}` : ''}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-left text-xs">
              <p className="font-bold text-[#0F172A]">{passTarget.packageName}</p>
              <p className="tabular-nums mt-0.5 text-slate-600">
                {formatDisplayDate(passTarget.date)} at {passTarget.timeSlot}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {passTarget.serviceLocation === 'mobile'
                  ? 'Doorstep Mobile Van — Tech calls 20 mins before arrival'
                  : `${STUDIO_INFO.address}, ${STUDIO_INFO.cityStateZip}`}
              </p>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Reschedule Bottom Sheet */}
      <BottomSheet
        isOpen={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title={rescheduleTarget ? `Reschedule #${rescheduleTarget.id}` : ''}
        subtitle={rescheduleTarget?.packageName}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {SERVICE_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  setRescheduleLocation(loc.id);
                  const nextBooked = getBookedSlotsForDate(rescheduleDate, loc.id);
                  if (nextBooked.includes(rescheduleSlot)) {
                    setRescheduleSlot(TIME_SLOTS.find((s) => !nextBooked.includes(s)) || '');
                  }
                }}
                className={`tap-feedback min-h-[48px] rounded-xl border px-3 py-2 text-left text-xs font-bold ${
                  rescheduleLocation === loc.id
                    ? 'border-[#0284C7] bg-[#E0F2FE]/60 text-[#0284C7]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {loc.id === 'studio' ? 'Studio Bay' : 'Doorstep Van (+₹199)'}
              </button>
            ))}
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Select Date
            </p>
            <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
              {upcomingDates.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => {
                    setRescheduleDate(d.iso);
                    const nextBooked = getBookedSlotsForDate(d.iso, rescheduleLocation);
                    if (nextBooked.includes(rescheduleSlot)) {
                      setRescheduleSlot(TIME_SLOTS.find((s) => !nextBooked.includes(s)) || '');
                    }
                  }}
                  className={`tap-feedback flex w-16 shrink-0 flex-col items-center rounded-2xl border py-2.5 ${
                    rescheduleDate === d.iso
                      ? 'border-[#0F172A] bg-[#0F172A] text-white'
                      : 'border-slate-200 bg-white text-[#0F172A]'
                  }`}
                >
                  <span className="text-[10px] opacity-75">{d.dayName}</span>
                  <span className="tabular-nums mt-0.5 text-sm font-extrabold">{d.dayNum}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Available Times
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isBooked = rescheduleBookedSlots.includes(slot);
                const active = rescheduleSlot === slot && !isBooked;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    onClick={() => setRescheduleSlot(slot)}
                    className={`tabular-nums tap-feedback rounded-xl border py-2.5 text-xs font-bold ${
                      isBooked
                        ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through'
                        : active
                        ? 'border-[#0284C7] bg-[#0284C7] text-white'
                        : 'border-slate-200 bg-white text-[#0F172A]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={!rescheduleSlot}
            onClick={handleSaveReschedule}
            className="tap-feedback flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#0284C7] text-sm font-bold text-white disabled:opacity-50"
          >
            <Check className="h-4 w-4" />
            <span>Update Slot</span>
          </button>
        </div>
      </BottomSheet>

      {/* Cancel Confirmation Bottom Sheet */}
      <BottomSheet
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title={cancelTarget ? `Cancel #${cancelTarget.id}?` : ''}
        subtitle="Your bay slot will be released immediately"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 text-xs text-rose-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <p className="leading-relaxed">
              This cancels your{' '}
              <strong>
                {cancelTarget && formatDisplayDate(cancelTarget.date)} at {cancelTarget?.timeSlot}
              </strong>{' '}
              appointment for {cancelTarget?.vehicleModel}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setCancelTarget(null)}
              className="tap-feedback h-12 rounded-2xl border border-slate-200 bg-white text-xs font-bold text-[#0F172A]"
            >
              Keep Booking
            </button>
            <button
              type="button"
              onClick={handleConfirmCancel}
              className="tap-feedback h-12 rounded-2xl bg-rose-600 text-xs font-bold text-white"
            >
              Yes, Cancel
            </button>
          </div>
        </div>
      </BottomSheet>
    </motion.div>
  );
}
