import { ArrowRight, Check, Clock, ShieldCheck, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomSheet from './BottomSheet';
import NumberTicker from './ui/NumberTicker';
import { useBooking } from '../context/BookingContext';
import {
  SERVICES,
  VEHICLE_SIZES,
  calculateServicePrice,
  formatINR,
} from '../data/servicesData';

export default function PackageDetailSheet({ packageId, onClose }) {
  const navigate = useNavigate();
  const { selectedVehicleSize, selectServiceForBooking } = useBooking();

  const pkg = SERVICES.find((s) => s.id === packageId);
  const currentSize =
    VEHICLE_SIZES.find((v) => v.id === selectedVehicleSize) || VEHICLE_SIZES[0];

  const price = pkg ? calculateServicePrice(pkg.basePrice, selectedVehicleSize) : 0;

  const handleBookNow = () => {
    if (!pkg) return;
    selectServiceForBooking(pkg.id, selectedVehicleSize);
    onClose();
    navigate('/book');
  };

  return (
    <BottomSheet
      isOpen={Boolean(pkg)}
      onClose={onClose}
      title={pkg?.name || ''}
      subtitle={pkg ? `${pkg.category} • ${currentSize.label}` : ''}
    >
      {pkg && (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200">
            <img
              src={pkg.image}
              alt={pkg.name}
              className="h-36 w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
                <Clock className="h-3 w-3 text-[#0284C7]" />
                {pkg.duration}
              </span>
              {pkg.popular && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                  <Star className="h-3 w-3 fill-white" />
                  Most Popular
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F4F6F8] px-4 py-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {currentSize.shortLabel} Rate
              </p>
              <NumberTicker
                value={price}
                prefix="₹"
                className="text-2xl font-extrabold text-[#0F172A]"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>48h Monsoon Guarantee</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">{pkg.tagline}</p>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Included Studio Steps
            </h3>
            <ul className="mt-2.5 space-y-2">
              {pkg.includes.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7]">
                    <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                  </span>
                  <span className="leading-snug">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleBookNow}
            className="tap-feedback flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#0284C7] px-5 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <span>Book {pkg.name} • {formatINR(price)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </BottomSheet>
  );
}
