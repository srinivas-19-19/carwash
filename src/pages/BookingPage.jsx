import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Truck,
} from 'lucide-react';
import NumberTicker from '../components/ui/NumberTicker';
import VehicleSilhouette from '../components/ui/VehicleSilhouette';
import QrCheckInPass from '../components/ui/QrCheckInPass';
import { useBooking } from '../context/BookingContext';
import {
  ADDONS,
  BOOKING_VEHICLE_TYPES,
  SERVICE_LOCATIONS,
  SERVICES,
  TIME_SLOTS,
  calculateServicePrice,
  formatDisplayDate,
  formatINR,
  getBookedSlotsForDate,
  getUpcomingDates,
} from '../data/servicesData';

const QUICK_MODELS = ['2023 Hyundai Creta', '2024 Tata Harrier', '2024 Honda City'];

function formatIndianPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export default function BookingPage() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  const { draftBooking, updateDraft, computeSummary, createBooking, resetDraft } = useBooking();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const upcomingDates = useMemo(() => getUpcomingDates(7), []);
  const summary = useMemo(() => computeSummary(draftBooking), [computeSummary, draftBooking]);

  const bookedSlots = useMemo(
    () => getBookedSlotsForDate(draftBooking.date, draftBooking.serviceLocation),
    [draftBooking.date, draftBooking.serviceLocation]
  );

  const scrollBodyTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAddon = (addonId) => {
    const exists = draftBooking.addonIds.includes(addonId);
    const nextIds = exists
      ? draftBooking.addonIds.filter((id) => id !== addonId)
      : [...draftBooking.addonIds, addonId];
    updateDraft({ addonIds: nextIds });
  };

  const handleLocationChange = (locationId) => {
    const nextBooked = getBookedSlotsForDate(draftBooking.date, locationId);
    const nextSlot = nextBooked.includes(draftBooking.timeSlot)
      ? TIME_SLOTS.find((s) => !nextBooked.includes(s)) || ''
      : draftBooking.timeSlot;
    updateDraft({ serviceLocation: locationId, timeSlot: nextSlot });
    setErrors((prev) => ({ ...prev, timeSlot: undefined }));
  };

  const handleDateChange = (isoDate) => {
    const nextBooked = getBookedSlotsForDate(isoDate, draftBooking.serviceLocation);
    const nextSlot = nextBooked.includes(draftBooking.timeSlot)
      ? TIME_SLOTS.find((s) => !nextBooked.includes(s)) || ''
      : draftBooking.timeSlot;
    updateDraft({ date: isoDate, timeSlot: nextSlot });
    setErrors((prev) => ({ ...prev, date: undefined, timeSlot: undefined }));
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};

    if (targetStep === 1) {
      if (!draftBooking.vehicleType) {
        nextErrors.vehicleType = 'Choose a vehicle type.';
      }
      if (!draftBooking.packageId) {
        nextErrors.packageId = 'Select a wash package.';
      }
    }

    if (targetStep === 2) {
      if (!draftBooking.date) {
        nextErrors.date = 'Select a date.';
      }
      if (!draftBooking.timeSlot || bookedSlots.includes(draftBooking.timeSlot)) {
        nextErrors.timeSlot = 'Select an available arrival time.';
      }
    }

    if (targetStep === 3) {
      if (!draftBooking.customerName.trim()) {
        nextErrors.customerName = 'Full name is required.';
      }
      const digits = draftBooking.customerPhone.replace(/\D/g, '');
      if (digits.length < 10) {
        nextErrors.customerPhone = 'Enter a valid 10-digit mobile number.';
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(draftBooking.customerEmail.trim())) {
        nextErrors.customerEmail = 'Enter a valid email address.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleBack = () => {
    if (step > 1) {
      setErrors({});
      setStep((prev) => prev - 1);
      scrollBodyTop();
    } else {
      navigate(-1);
    }
  };

  const handleContinue = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(3, prev + 1));
    scrollBodyTop();
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    const created = createBooking(draftBooking);
    setConfirmedBooking(created);
    resetDraft();
    scrollBodyTop();
  };

  if (confirmedBooking) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full flex-col bg-[#F4F6F8]"
      >
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
          <span className="text-sm font-bold text-[#0F172A]">Booking Confirmed</span>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="tap-feedback text-xs font-bold text-[#0284C7]"
          >
            Done
          </button>
        </header>

        <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-8 pt-4">
          <div className="m3-card overflow-hidden rounded-2xl bg-white">
            <div className="bg-[#0F172A] px-5 py-5 text-white">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Bay Reserved</span>
              </div>
              <h1 className="mt-2.5 text-lg font-extrabold">
                See you soon, {confirmedBooking.customerName.split(' ')[0]}!
              </h1>
              <p className="mt-0.5 text-xs text-slate-300">
                Receipt sent to {confirmedBooking.customerEmail}
              </p>
            </div>

            <div className="relative flex items-center bg-white">
              <div className="-ml-2.5 h-5 w-5 shrink-0 rounded-full border border-slate-200 bg-[#F4F6F8]" />
              <div className="w-full border-t border-dashed border-slate-200" />
              <div className="-mr-2.5 h-5 w-5 shrink-0 rounded-full border border-slate-200 bg-[#F4F6F8]" />
            </div>

            <div className="space-y-4 p-5 pt-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F6F8] p-3.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Bay Check-In Pass
                  </p>
                  <p className="tabular-nums mt-0.5 text-lg font-extrabold text-[#0F172A]">
                    #{confirmedBooking.id}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                    {confirmedBooking.status}
                  </span>
                </div>
                <QrCheckInPass code={confirmedBooking.id} size={76} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Arrival</p>
                  <p className="tabular-nums mt-1 font-bold text-[#0F172A]">
                    {formatDisplayDate(confirmedBooking.date)}
                  </p>
                  <p className="tabular-nums font-semibold text-[#0284C7]">
                    {confirmedBooking.timeSlot}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Location</p>
                  <p className="mt-1 font-bold text-[#0F172A]">
                    {confirmedBooking.serviceLocation === 'mobile' ? 'Doorstep Van' : 'Studio Bay'}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {confirmedBooking.serviceLocation === 'mobile'
                      ? 'Call 20m prior'
                      : '100ft Rd, Indiranagar'}
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-slate-200 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-400">Service</p>
                      <p className="mt-0.5 font-bold text-[#0F172A]">
                        {confirmedBooking.packageName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {confirmedBooking.vehicleModel} • {confirmedBooking.durationText}
                      </p>
                    </div>
                    <span className="tabular-nums text-lg font-extrabold text-[#0284C7]">
                      {formatINR(confirmedBooking.totalPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/bookings')}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] text-sm font-bold text-white"
                >
                  <span>View in My Bookings</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="tap-feedback flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0F172A]"
                >
                  Return Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="flex h-full flex-col bg-[#F4F6F8]"
    >
      <header className="shrink-0 bg-white">
        <div className="flex h-14 items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Back"
              className="tap-feedback flex h-9 w-9 items-center justify-center rounded-full text-[#0F172A] hover:bg-slate-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-base font-extrabold tracking-tight text-[#0F172A]">
              Schedule Wash
            </h1>
          </div>

          <span className="tabular-nums rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-bold text-[#0284C7]">
            Step {step} of 3
          </span>
        </div>

        <div className="h-1 w-full bg-slate-100">
          <motion.div
            animate={{ width: `${Math.round((step / 3) * 100)}%` }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="h-full bg-[#0284C7]"
          />
        </div>
      </header>

      <div ref={scrollContainerRef} className="no-scrollbar flex-1 overflow-y-auto px-4 pb-24 pt-4">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.16 }}
              className="space-y-5"
            >
              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  1. Vehicle Category
                </h2>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {BOOKING_VEHICLE_TYPES.map((type) => {
                    const active = draftBooking.vehicleType === type.id;
                    return (
                      <motion.button
                        key={type.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => updateDraft({ vehicleType: type.id })}
                        className={`flex min-h-[68px] flex-col justify-between rounded-2xl border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#0284C7] bg-[#E0F2FE]/55 ring-1 ring-[#0284C7]'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <VehicleSilhouette
                            type={type.id}
                            className={`h-5 w-11 ${
                              active ? 'text-[#0284C7]' : 'text-slate-600'
                            }`}
                          />
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#0284C7] bg-[#0284C7] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <div className="mt-1.5">
                          <p className="text-xs font-bold text-[#0F172A]">{type.label}</p>
                          <p className="truncate text-[10px] text-slate-500">{type.hint}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
                {errors.vehicleType && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">
                    {errors.vehicleType}
                  </p>
                )}

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={draftBooking.vehicleModel}
                    onChange={(e) => updateDraft({ vehicleModel: e.target.value })}
                    placeholder="Model (e.g. Creta)"
                    aria-label="Vehicle make and model"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={draftBooking.licensePlate}
                    onChange={(e) =>
                      updateDraft({ licensePlate: e.target.value.toUpperCase() })
                    }
                    placeholder="KA-03-MN-4821"
                    aria-label="Registration number"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium uppercase text-[#0F172A] placeholder:normal-case placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                  />
                </div>

                <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
                  {QUICK_MODELS.map((model) => (
                    <button
                      key={model}
                      type="button"
                      onClick={() => updateDraft({ vehicleModel: model })}
                      className="tap-feedback shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-slate-600 hover:border-[#0284C7]"
                    >
                      + {model}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  2. Select Package
                </h2>
                <div className="mt-2 space-y-2">
                  {SERVICES.map((pkg) => {
                    const active = draftBooking.packageId === pkg.id;
                    const price = calculateServicePrice(pkg.basePrice, draftBooking.vehicleSize);
                    return (
                      <motion.button
                        key={pkg.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => updateDraft({ packageId: pkg.id })}
                        className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border p-2.5 text-left transition-colors ${
                          active
                            ? 'border-[#0284C7] bg-[#E0F2FE]/55 ring-1 ring-[#0284C7]'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <img
                          src={pkg.image}
                          alt={pkg.name}
                          className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-bold text-[#0F172A]">
                              {pkg.name}
                            </span>
                            <span className="tabular-nums rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                              {pkg.shortDuration}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-slate-500">
                            {pkg.tagline}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <NumberTicker
                            value={price}
                            prefix="₹"
                            className="text-xs font-extrabold text-[#0F172A]"
                          />
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#0284C7] bg-[#0284C7] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  3. Add-On Extras (Optional)
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ADDONS.map((addon) => {
                    const checked = draftBooking.addonIds.includes(addon.id);
                    return (
                      <motion.button
                        key={addon.id}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleToggleAddon(addon.id)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                          checked
                            ? 'border-[#0284C7] bg-[#0284C7] text-white'
                            : 'border-slate-200 bg-white text-[#0F172A]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                        <span>{addon.name}</span>
                        <span className="tabular-nums opacity-85">+{formatINR(addon.price)}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.16 }}
              className="space-y-5"
            >
              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Service Location
                </h2>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {SERVICE_LOCATIONS.map((loc) => {
                    const active = draftBooking.serviceLocation === loc.id;
                    const Icon = loc.id === 'studio' ? Building2 : Truck;
                    return (
                      <motion.button
                        key={loc.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleLocationChange(loc.id)}
                        className={`flex min-h-[72px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors ${
                          active
                            ? 'border-[#0284C7] bg-[#E0F2FE]/55 ring-1 ring-[#0284C7]'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Icon
                            className={`h-4 w-4 ${
                              active ? 'text-[#0284C7]' : 'text-slate-500'
                            }`}
                          />
                          <span className="tabular-nums rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                            {loc.fee === 0 ? 'Free' : `+${formatINR(loc.fee)}`}
                          </span>
                        </div>
                        <div>
                          <p className="mt-2 text-xs font-bold text-[#0F172A]">
                            {loc.id === 'studio' ? 'Studio Bay' : 'Doorstep Van'}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {loc.id === 'studio' ? '100ft Rd, Indiranagar' : 'Home / Office'}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Select Date
                </h2>
                <div className="no-scrollbar -mx-4 mt-2 flex snap-x gap-2 overflow-x-auto px-4 pb-1">
                  {upcomingDates.map((d) => {
                    const active = draftBooking.date === d.iso;
                    const openCount =
                      TIME_SLOTS.length -
                      getBookedSlotsForDate(d.iso, draftBooking.serviceLocation).length;
                    return (
                      <motion.button
                        key={d.iso}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleDateChange(d.iso)}
                        className={`flex w-[66px] shrink-0 snap-start flex-col items-center rounded-2xl border py-2.5 transition-colors ${
                          active
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-slate-200 bg-white text-[#0F172A]'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-semibold ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {d.dayName}
                        </span>
                        <span className="tabular-nums mt-0.5 text-base font-extrabold">
                          {d.dayNum}
                        </span>
                        <span
                          className={`tabular-nums mt-0.5 text-[9.5px] font-semibold ${
                            active ? 'text-[#38BDF8]' : 'text-emerald-600'
                          }`}
                        >
                          {openCount} open
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
                {errors.date && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.date}</p>
                )}
              </section>

              <section>
                <div className="flex items-center justify-between">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Arrival Time
                  </h2>
                  <span className="text-[11px] text-slate-400">Booked slots disabled</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot);
                    const active = draftBooking.timeSlot === slot && !isBooked;
                    return (
                      <motion.button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        whileTap={isBooked ? undefined : { scale: 0.95 }}
                        onClick={() => {
                          updateDraft({ timeSlot: slot });
                          setErrors((prev) => ({ ...prev, timeSlot: undefined }));
                        }}
                        className={`tabular-nums flex min-h-[46px] flex-col items-center justify-center rounded-xl border px-2 py-2 text-xs font-bold transition-colors ${
                          isBooked
                            ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through'
                            : active
                            ? 'border-[#0284C7] bg-[#0284C7] text-white'
                            : 'border-slate-200 bg-white text-[#0F172A]'
                        }`}
                      >
                        <span>{slot}</span>
                      </motion.button>
                    );
                  })}
                </div>
                {errors.timeSlot && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors.timeSlot}</p>
                )}
              </section>
            </motion.div>
          )}

          {step === 3 && (
            <motion.form
              key="step-3"
              id="native-booking-form"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.16 }}
              onSubmit={handleConfirm}
              noValidate
              className="space-y-4"
            >
              <div className="m3-card rounded-2xl p-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">{summary.pkg.name}</p>
                    <p className="tabular-nums text-[11px] text-slate-500">
                      {formatDisplayDate(draftBooking.date)} • {draftBooking.timeSlot}
                    </p>
                  </div>
                  <span className="tabular-nums inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">
                    <Clock className="h-3 w-3" />
                    {summary.durationText}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>
                      Vehicle ({draftBooking.vehicleType}
                      {draftBooking.vehicleModel ? ` • ${draftBooking.vehicleModel}` : ''})
                    </span>
                    <span className="tabular-nums font-bold text-[#0F172A]">
                      {formatINR(summary.packagePrice)}
                    </span>
                  </div>
                  {summary.selectedAddons.map((addon) => (
                    <div key={addon.id} className="flex justify-between text-slate-600">
                      <span>+ {addon.name}</span>
                      <span className="tabular-nums font-semibold">{formatINR(addon.price)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-slate-600">
                    <span>{summary.locationObj.id === 'studio' ? 'Studio Bay' : 'Doorstep Van'}</span>
                    <span className="tabular-nums font-semibold">
                      {summary.locationFee === 0 ? 'Free' : `+${formatINR(summary.locationFee)}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="m-name" className="block text-xs font-bold text-[#0F172A]">
                    Full Name *
                  </label>
                  <input
                    id="m-name"
                    type="text"
                    value={draftBooking.customerName}
                    onChange={(e) => {
                      updateDraft({ customerName: e.target.value });
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }}
                    placeholder="Aarav Kulkarni"
                    className={`mt-1 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#0F172A] focus:outline-none ${
                      errors.customerName
                        ? 'border-rose-400'
                        : 'border-slate-200 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="m-phone" className="block text-xs font-bold text-[#0F172A]">
                    Mobile Number (+91) *
                  </label>
                  <input
                    id="m-phone"
                    type="tel"
                    value={draftBooking.customerPhone}
                    onChange={(e) => {
                      updateDraft({ customerPhone: formatIndianPhone(e.target.value) });
                      setErrors((prev) => ({ ...prev, customerPhone: undefined }));
                    }}
                    placeholder="98450 12345"
                    className={`tabular-nums mt-1 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#0F172A] focus:outline-none ${
                      errors.customerPhone
                        ? 'border-rose-400'
                        : 'border-slate-200 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.customerPhone && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">
                      {errors.customerPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="m-email" className="block text-xs font-bold text-[#0F172A]">
                    Email Address *
                  </label>
                  <input
                    id="m-email"
                    type="email"
                    value={draftBooking.customerEmail}
                    onChange={(e) => {
                      updateDraft({ customerEmail: e.target.value });
                      setErrors((prev) => ({ ...prev, customerEmail: undefined }));
                    }}
                    placeholder="aarav@example.in"
                    className={`mt-1 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[#0F172A] focus:outline-none ${
                      errors.customerEmail
                        ? 'border-rose-400'
                        : 'border-slate-200 focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.customerEmail && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">
                      {errors.customerEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="m-notes" className="block text-xs font-bold text-[#0F172A]">
                    Notes / Gate Pass <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <textarea
                    id="m-notes"
                    rows={2}
                    value={draftBooking.notes}
                    onChange={(e) => updateDraft({ notes: e.target.value })}
                    placeholder="Apartment basement pillar or trim notes..."
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
                  />
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3">
        {step < 3 ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleContinue}
            className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#0284C7] px-5 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <span>
              Continue • <NumberTicker value={summary.totalPrice} prefix="₹" />
            </span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        ) : (
          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            form="native-booking-form"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#0284C7] px-5 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              Confirm Booking • <NumberTicker value={summary.totalPrice} prefix="₹" />
            </span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
