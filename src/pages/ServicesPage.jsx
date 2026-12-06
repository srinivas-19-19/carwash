import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Plus, Star, Wrench } from 'lucide-react';
import NumberTicker from '../components/ui/NumberTicker';
import { useBooking } from '../context/BookingContext';
import {
  ADDONS,
  SERVICES,
  VEHICLE_SIZES,
  calculateServicePrice,
  formatINR,
} from '../data/servicesData';

const FILTER_CHIPS = [
  { id: 'All', label: 'All' },
  { id: 'Exterior Wash', label: 'Exterior' },
  { id: 'Interior Detailing', label: 'Interior' },
  { id: 'Paint Protection', label: 'Protection' },
  { id: 'Add-ons', label: 'Add-ons' },
];

export default function ServicesPage({ onInspectPackage }) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const {
    selectedVehicleSize,
    draftBooking,
    updateDraft,
    computeSummary,
    addToast,
  } = useBooking();

  const summary = computeSummary(draftBooking);
  const currentSize =
    VEHICLE_SIZES.find((v) => v.id === selectedVehicleSize) || VEHICLE_SIZES[0];

  const showPackages = activeFilter !== 'Add-ons';
  const showAddons = activeFilter === 'All' || activeFilter === 'Add-ons';

  const visiblePackages =
    activeFilter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  const handleSelectPackage = (pkg) => {
    updateDraft({ packageId: pkg.id });
    addToast(`${pkg.name} selected`, 'success');
  };

  const handleToggleAddon = (addon) => {
    const exists = draftBooking.addonIds.includes(addon.id);
    const nextIds = exists
      ? draftBooking.addonIds.filter((id) => id !== addon.id)
      : [...draftBooking.addonIds, addon.id];
    updateDraft({ addonIds: nextIds });
    addToast(
      exists ? `Removed ${addon.name}` : `Added ${addon.name} (+${formatINR(addon.price)})`,
      exists ? 'info' : 'success'
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="flex min-h-full flex-col"
    >
      {/* Sticky Filter Chips Row */}
      <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#F4F6F8]/95 px-4 py-2.5 backdrop-blur-md">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {FILTER_CHIPS.map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveFilter(chip.id)}
                className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="services-chip-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#0F172A]"
                  />
                )}
                <span className="relative z-10">{chip.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact List-Tile Cards */}
      <div className="flex-1 space-y-5 px-4 pb-24 pt-3.5">
        {showPackages && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h1 className="text-[13px] font-bold text-[#0F172A]">
                Packages ({currentSize.shortLabel})
              </h1>
              <span className="text-[11px] text-slate-500">Tap image for steps</span>
            </div>

            {visiblePackages.map((pkg) => {
              const price = calculateServicePrice(pkg.basePrice, selectedVehicleSize);
              const isSelected = draftBooking.packageId === pkg.id;

              return (
                <motion.div
                  layout
                  key={pkg.id}
                  className={`m3-card flex items-center gap-3 rounded-2xl p-3 transition-colors ${
                    isSelected
                      ? 'border-[#0284C7] bg-[#E0F2FE]/25 ring-1 ring-[#0284C7]'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectPackage(pkg.id)}
                    className="tap-feedback flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[13px] font-bold text-[#0F172A]">
                          {pkg.name}
                        </span>
                        {pkg.popular && (
                          <Star className="h-3 w-3 shrink-0 fill-[#D97706] text-[#D97706]" />
                        )}
                      </div>

                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="tabular-nums inline-flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                          <Clock className="h-2.5 w-2.5" />
                          {pkg.shortDuration}
                        </span>
                        <span className="tabular-nums text-[10.5px] font-medium text-slate-500">
                          {pkg.includes.length} steps
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-1 text-[11px] text-slate-500">
                        {pkg.tagline}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <NumberTicker
                      value={price}
                      prefix="₹"
                      className="text-[13.5px] font-extrabold text-[#0F172A]"
                    />
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleSelectPackage(pkg)}
                      aria-label={isSelected ? `${pkg.name} selected` : `Select ${pkg.name}`}
                      className={`inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition-colors ${
                        isSelected
                          ? 'bg-[#0284C7] text-white'
                          : 'border border-slate-200 bg-[#F4F6F8] text-[#0F172A]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3 w-3 stroke-[2.5]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Select</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </section>
        )}

        {showAddons && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-bold text-[#0F172A]">Add-On Extras</h2>
              <span className="text-[11px] text-slate-500">Optional upgrades</span>
            </div>

            {ADDONS.map((addon) => {
              const checked = draftBooking.addonIds.includes(addon.id);
              return (
                <motion.button
                  key={addon.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleToggleAddon(addon)}
                  className={`m3-card flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors ${
                    checked
                      ? 'border-[#0284C7] bg-[#E0F2FE]/25 ring-1 ring-[#0284C7]'
                      : ''
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      checked
                        ? 'bg-[#0284C7] text-white'
                        : 'border border-slate-200 bg-[#F4F6F8] text-slate-600'
                    }`}
                  >
                    <Wrench className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[13px] font-bold text-[#0F172A]">
                        {addon.name}
                      </span>
                      <span className="tabular-nums rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                        {addon.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                      {addon.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="tabular-nums text-xs font-extrabold text-[#0284C7]">
                      +{formatINR(addon.price)}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-lg border transition-colors ${
                        checked
                          ? 'border-[#0284C7] bg-[#0284C7] text-white'
                          : 'border-slate-300 bg-white text-slate-500'
                      }`}
                    >
                      {checked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </section>
        )}
      </div>

      {/* Floating Bottom Action Dock */}
      <AnimatePresence>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="pointer-events-none sticky bottom-3 z-20 px-4 pb-3"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/book')}
            className="pointer-events-auto flex h-13 w-full items-center justify-between rounded-2xl bg-[#0F172A] px-4 text-white shadow-[0_10px_24px_rgba(15,23,42,0.28)]"
          >
            <div className="min-w-0 text-left">
              <p className="truncate text-xs font-bold text-white">{summary.pkg.name}</p>
              <p className="tabular-nums text-[11px] text-slate-300">
                {summary.durationText}
                {summary.selectedAddons.length > 0
                  ? ` • +${summary.selectedAddons.length} add-on`
                  : ''}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0284C7] px-3 py-1.5 text-xs font-extrabold text-white">
              <span>
                Book • <NumberTicker value={summary.totalPrice} prefix="₹" />
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </motion.button>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
