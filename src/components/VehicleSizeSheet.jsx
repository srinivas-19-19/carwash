import { Check } from 'lucide-react';
import BottomSheet from './BottomSheet';
import VehicleSilhouette from './ui/VehicleSilhouette';
import { useBooking } from '../context/BookingContext';
import { VEHICLE_SIZES, calculateServicePrice, formatINR } from '../data/servicesData';

export default function VehicleSizeSheet({ isOpen, onClose }) {
  const { selectedVehicleSize, syncVehicleSize, addToast } = useBooking();

  const handleSelect = (size) => {
    syncVehicleSize(size.id);
    addToast(`Rates updated for ${size.label}`, 'info');
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Select Vehicle Category"
      subtitle="Service prices recalculate instantly in ₹"
    >
      <div className="space-y-2.5">
        {VEHICLE_SIZES.map((size) => {
          const active = selectedVehicleSize === size.id;
          const expressSample = calculateServicePrice(599, size.id);
          return (
            <button
              key={size.id}
              type="button"
              onClick={() => handleSelect(size)}
              className={`tap-feedback flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left ${
                active
                  ? 'border-[#0284C7] bg-[#E0F2FE]/45 ring-1 ring-[#0284C7]'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'border border-slate-200 bg-[#F4F6F8] text-[#0F172A]'
                  }`}
                >
                  <VehicleSilhouette type={size.id} className="h-5 w-11" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-bold text-[#0F172A]">{size.label}</p>
                    <span className="tabular-nums rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                      From {formatINR(expressSample)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{size.examples}</p>
                </div>
              </div>

              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  active
                    ? 'border-[#0284C7] bg-[#0284C7] text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {active && <Check className="h-3 w-3" />}
              </span>
            </button>
          );
        })}
      </div>
    </BottomSheet>
  );
}
