import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  Check,
  ChevronRight,
  Clock,
  Droplets,
  Plus,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import NumberTicker from '../components/ui/NumberTicker';
import { useBooking } from '../context/BookingContext';
import {
  REVIEWS,
  SERVICES,
  VEHICLE_SIZES,
  calculateServicePrice,
  formatDisplayDate,
  formatIsoDate,
} from '../data/servicesData';

const TRACKER_STEPS = ['Booked', 'Bay Ready', 'Washing', 'Done'];

export default function HomePage({ onInspectPackage }) {
  const navigate = useNavigate();
  const {
    bookings,
    selectedVehicleSize,
    selectServiceForBooking,
    startQuickBooking,
  } = useBooking();

  const currentSize =
    VEHICLE_SIZES.find((v) => v.id === selectedVehicleSize) || VEHICLE_SIZES[0];
  const upcomingBooking = bookings.find((b) => b.status === 'Confirmed');
  const popularPackages = SERVICES.filter((s) => s.featured || s.id === 'hand-wash-wax');

  const handleInstantBook = () => {
    startQuickBooking({
      packageId: 'express-exterior',
      serviceLocation: 'studio',
      date: formatIsoDate(new Date()),
      timeSlot: '02:30 PM',
      toastMessage: 'Bay 2 slot (Today 2:30 PM) held in booking',
    });
    navigate('/book');
  };

  const quickTiles = [
    {
      id: 'express-exterior',
      label: 'Express Wash',
      price: calculateServicePrice(599, selectedVehicleSize),
      duration: '45m',
      icon: Droplets,
      iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
      action: () => {
        selectServiceForBooking('express-exterior', selectedVehicleSize);
        navigate('/book');
      },
    },
    {
      id: 'full-signature-detail',
      label: 'Interior Clean',
      price: calculateServicePrice(2499, selectedVehicleSize),
      duration: '2.5h',
      icon: Sparkles,
      iconBg: 'bg-amber-50 text-[#D97706]',
      action: () => {
        selectServiceForBooking('full-signature-detail', selectedVehicleSize);
        navigate('/book');
      },
    },
    {
      id: 'ceramic-shield',
      label: 'Ceramic Coat',
      price: calculateServicePrice(7999, selectedVehicleSize),
      duration: '4.5h',
      icon: Shield,
      iconBg: 'bg-slate-100 text-[#0F172A]',
      action: () => {
        selectServiceForBooking('ceramic-shield', selectedVehicleSize);
        navigate('/book');
      },
    },
    {
      id: 'mobile-van',
      label: 'Doorstep Van',
      price: null,
      duration: 'Home / Office',
      icon: Truck,
      iconBg: 'bg-emerald-50 text-emerald-700',
      action: () => {
        startQuickBooking({
          packageId: 'full-signature-detail',
          serviceLocation: 'mobile',
          toastMessage: 'Doorstep Mobile Van selected',
        });
        navigate('/book');
      },
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-4 px-4 pb-6 pt-3.5"
    >
      {/* Editorial Photographic Studio Bay Card */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800/15 bg-[#0F172A] text-white">
        <img
          src="/images/hero-detailing.jpg"
          alt="Veloce Auto Spa Studio Bay"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/88 to-[#0F172A]/55" />

        <div className="relative p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-300 ring-1 ring-emerald-400/25">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>BAY 2 AVAILABLE</span>
            </div>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
              {currentSize.shortLabel} Rates
            </span>
          </div>

          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-300">Next Studio Slot</p>
              <p className="tabular-nums mt-0.5 text-[17px] font-extrabold leading-tight text-white">
                Today, 2:30 PM
              </p>
              <p className="mt-1 truncate text-[11px] text-slate-300">
                Bay 1 active • Doorstep Van: 2 slots open
              </p>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleInstantBook}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0284C7] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0369A1]"
            >
              <span>Instant Book</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Active Booking Mini-Tracker with Connected Node Track */}
      {upcomingBooking && (
        <motion.section
          whileTap={{ scale: 0.985 }}
          onClick={() => navigate('/bookings')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate('/bookings');
          }}
          className="m3-card cursor-pointer rounded-2xl p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="tabular-nums shrink-0 rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[10.5px] font-bold text-[#0284C7]">
                #{upcomingBooking.id}
              </span>
              <span className="truncate text-xs font-bold text-[#0F172A]">
                {upcomingBooking.packageName}
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-[#0284C7]">
              Pass <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <p className="tabular-nums mt-1 truncate text-[11px] text-slate-500">
            {formatDisplayDate(upcomingBooking.date)} • {upcomingBooking.timeSlot} •{' '}
            {upcomingBooking.vehicleModel}
          </p>

          {/* Connected Stepper Track */}
          <div className="relative mt-3.5 px-2">
            <div className="absolute left-6 right-6 top-2 h-0.5 bg-slate-200" />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '32%' }}
              transition={{ duration: 0.5 }}
              className="absolute left-6 top-2 h-0.5 bg-[#0284C7]"
            />
            <div className="relative grid grid-cols-4">
              {TRACKER_STEPS.map((label, idx) => {
                const done = idx === 0;
                const current = idx === 1;
                return (
                  <div key={label} className="flex flex-col items-center">
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                        done
                          ? 'border-[#0284C7] bg-[#0284C7] text-white'
                          : current
                          ? 'border-[#0284C7] bg-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                      {current && <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />}
                    </span>
                    <span
                      className={`mt-1 text-[10px] font-semibold ${
                        done || current ? 'text-[#0F172A]' : 'text-slate-400'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>
      )}

      {/* Compact Horizontal 2x2 Quick Actions Bento Grid */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[13px] font-bold tracking-tight text-[#0F172A]">Quick Book</h2>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="tap-feedback text-[11.5px] font-bold text-[#0284C7]"
          >
            All Services →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {quickTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={tile.action}
                className="m3-card flex items-center gap-2.5 rounded-2xl p-3 text-left hover:border-slate-300"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tile.iconBg}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-bold text-[#0F172A]">{tile.label}</p>
                  <p className="tabular-nums mt-0.5 truncate text-[11px] font-semibold text-[#0284C7]">
                    {tile.price !== null ? (
                      <>
                        <NumberTicker value={tile.price} prefix="₹" />{' '}
                        <span className="font-normal text-slate-400">• {tile.duration}</span>
                      </>
                    ) : (
                      <span className="text-emerald-700">+₹199 • At home</span>
                    )}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Horizontal "Popular Packages" Carousel */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[13px] font-bold tracking-tight text-[#0F172A]">
            Popular Packages
          </h2>
          <span className="text-[11px] font-medium text-slate-400">Swipe →</span>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1">
          {popularPackages.map((pkg) => {
            const price = calculateServicePrice(pkg.basePrice, selectedVehicleSize);
            return (
              <div
                key={pkg.id}
                className="m3-card w-[238px] shrink-0 snap-start overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => onInspectPackage(pkg.id)}
                  className="tap-feedback relative block w-full text-left"
                >
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-28 w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/10 to-transparent" />
                  <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between">
                    <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                      <Clock className="h-2.5 w-2.5 text-[#0284C7]" />
                      {pkg.shortDuration}
                    </span>
                    {pkg.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-2 py-0.5 text-[10px] font-bold text-white">
                        <Star className="h-2.5 w-2.5 fill-white" />
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="absolute bottom-2 left-3 right-3 truncate text-[13.5px] font-bold text-white">
                    {pkg.name}
                  </p>
                </button>

                <div className="p-3">
                  <p className="line-clamp-2 min-h-[30px] text-[11px] leading-snug text-slate-500">
                    {pkg.tagline}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div>
                      <NumberTicker
                        value={price}
                        prefix="₹"
                        className="text-base font-extrabold text-[#0F172A]"
                      />
                      <span className="ml-1 text-[10px] font-medium text-slate-400">
                        {currentSize.shortLabel}
                      </span>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        selectServiceForBooking(pkg.id, selectedVehicleSize);
                        navigate('/book');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#0F172A] px-3 py-1.5 text-[11.5px] font-bold text-white hover:bg-[#1E293B]"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>Book</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Studio Trust Strip + Driver Reviews */}
      <section className="space-y-2.5">
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white px-2 py-2">
            pH-Neutral Foam
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-2 py-2">
            RO Spot-Free Water
          </div>
          <div className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-2">
            <ShieldCheck className="h-3 w-3 text-emerald-600" />
            <span>48h Rain Rinse</span>
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="m3-card w-[240px] shrink-0 snap-start rounded-2xl p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-[#D97706]">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="h-3 w-3 fill-[#D97706] text-[#D97706]" />
                  ))}
                </div>
                <span className="text-[10px] text-slate-400">{review.date}</span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="mt-2 truncate text-[11px] font-bold text-[#0F172A]">
                {review.name} <span className="font-normal text-slate-400">• {review.car}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Compact Club Promo Banner */}
      <section>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/membership')}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#0284C7]/25 bg-[#E0F2FE]/55 p-3 text-left"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284C7] text-white">
              <Car className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F172A]">Unlimited Wash Club</p>
              <p className="text-[11px] text-slate-600">
                Unlimited studio hand washes from{' '}
                <span className="tabular-nums font-bold text-[#0F172A]">₹799/mo</span>
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#0284C7]" />
        </motion.button>
      </section>
    </motion.div>
  );
}
