import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Crown, ShieldCheck, Sparkles, Star } from 'lucide-react';
import NumberTicker from '../components/ui/NumberTicker';
import SegmentedTabs from '../components/ui/SegmentedTabs';
import { useBooking } from '../context/BookingContext';
import {
  MEMBERSHIP_FAQS,
  MEMBERSHIP_TIERS,
  SERVICES,
  calculateServicePrice,
  formatINR,
} from '../data/servicesData';

export default function MembershipPage() {
  const { activeMembership, selectMembershipPlan, selectedVehicleSize } = useBooking();

  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedTierId, setSelectedTierId] = useState(
    activeMembership?.id || 'unlimited-pro'
  );
  const [washesPerMonth, setWashesPerMonth] = useState(4);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const selectedTier =
    MEMBERSHIP_TIERS.find((t) => t.id === selectedTierId) || MEMBERSHIP_TIERS[1];
  const displayPrice =
    billingCycle === 'annual' ? selectedTier.annualMonthlyPrice : selectedTier.monthlyPrice;

  const isCurrentActive =
    activeMembership?.id === selectedTier.id &&
    activeMembership?.billingCycle === billingCycle;

  const expressService = SERVICES.find((s) => s.id === 'express-exterior') || SERVICES[0];
  const singleWashPrice = calculateServicePrice(expressService.basePrice, selectedVehicleSize);
  const payPerWashCost = washesPerMonth * singleWashPrice;

  const unlimitedPro =
    MEMBERSHIP_TIERS.find((t) => t.id === 'unlimited-pro') || MEMBERSHIP_TIERS[1];
  const proCost =
    billingCycle === 'annual' ? unlimitedPro.annualMonthlyPrice : unlimitedPro.monthlyPrice;
  const monthlySavings = Math.max(0, payPerWashCost - proCost);
  const maxBar = Math.max(payPerWashCost, proCost, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-4 px-4 pb-6 pt-3.5"
    >
      {/* Digital Wallet-Style Membership Pass Card */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0F172A] p-4.5 text-white shadow-sm">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#0284C7]/25 blur-xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#0284C7]" />

        <div className="relative flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0284C7] text-white">
              <Crown className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Veloce Wallet Pass
              </p>
              <p className="text-sm font-extrabold text-white">{selectedTier.name}</p>
            </div>
          </div>

          {activeMembership?.id === selectedTier.id ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              <ShieldCheck className="h-3 w-3" />
              Active Pass
            </span>
          ) : selectedTier.popular ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-2.5 py-0.5 text-[10px] font-bold text-white">
              <Star className="h-2.5 w-2.5 fill-white" />
              Popular
            </span>
          ) : null}
        </div>

        <div className="relative mt-4 flex items-baseline justify-between border-y border-white/10 py-3">
          <div>
            <NumberTicker value={displayPrice} prefix="₹" className="text-2xl font-extrabold" />
            <span className="ml-1 text-xs text-slate-300">/ month</span>
          </div>
          <span className="text-[11px] font-semibold text-[#38BDF8]">
            {selectedTier.washAllowance}
          </span>
        </div>

        <ul className="relative mt-3 space-y-1.5 text-xs text-slate-200">
          {selectedTier.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => selectMembershipPlan(selectedTier, billingCycle)}
          className={`relative mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold ${
            isCurrentActive
              ? 'bg-emerald-500 text-white'
              : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
          }`}
        >
          {isCurrentActive ? (
            <>
              <Check className="h-4 w-4" />
              <span>Pass Active in Your Wallet</span>
            </>
          ) : (
            <span>Activate {selectedTier.name}</span>
          )}
        </motion.button>
      </section>

      {/* Billing Cycle & Tier Selector */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[13px] font-bold text-[#0F172A]">Compare Plans</h2>
          <SegmentedTabs
            layoutId="club-billing-pill"
            variant="cobalt"
            value={billingCycle}
            onChange={setBillingCycle}
            className="w-48"
            tabs={[
              { id: 'monthly', label: 'Monthly' },
              { id: 'annual', label: 'Annual -20%' },
            ]}
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {MEMBERSHIP_TIERS.map((tier) => {
            const active = selectedTierId === tier.id;
            const rate =
              billingCycle === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
            return (
              <motion.button
                key={tier.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedTierId(tier.id)}
                className={`rounded-2xl border p-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#0284C7] bg-[#E0F2FE]/55 ring-1 ring-[#0284C7]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <p className="truncate text-[11px] font-bold text-[#0F172A]">
                  {tier.name.replace(' Detail Club', '')}
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0284C7]">
                  <NumberTicker value={rate} prefix="₹" />
                  <span className="text-[10px] font-medium text-slate-400">/mo</span>
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Interactive Wash-Frequency Savings Slider */}
      <section className="m3-card rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
            <Sparkles className="h-4 w-4 text-[#0284C7]" />
            <span>Monthly Savings Calculator</span>
          </div>
          <span className="tabular-nums rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0284C7]">
            {washesPerMonth} {washesPerMonth === 1 ? 'wash' : 'washes'}/mo
          </span>
        </div>

        <input
          type="range"
          min={1}
          max={10}
          step={1}
          value={washesPerMonth}
          onChange={(e) => setWashesPerMonth(Number(e.target.value))}
          aria-label="Washes per month"
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0284C7]"
        />

        <div className="mt-3.5 space-y-2 text-xs">
          <div>
            <div className="flex justify-between font-semibold text-slate-600">
              <span>Pay-Per-Wash ({washesPerMonth} × {formatINR(singleWashPrice)})</span>
              <NumberTicker
                value={payPerWashCost}
                prefix="₹"
                suffix="/mo"
                className="font-bold text-[#0F172A]"
              />
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                animate={{ width: `${Math.round((payPerWashCost / maxBar) * 100)}%` }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="h-full rounded-full bg-slate-500"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold text-[#0284C7]">
              <span>Unlimited Pro ({billingCycle})</span>
              <NumberTicker
                value={proCost}
                prefix="₹"
                suffix="/mo"
                className="font-extrabold text-[#0284C7]"
              />
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                animate={{ width: `${Math.round((proCost / maxBar) * 100)}%` }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="h-full rounded-full bg-[#0284C7]"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#E0F2FE]/50 px-3 py-2 text-xs">
          <span className="font-semibold text-[#0F172A]">Estimated Club Savings</span>
          <span className="font-extrabold text-[#0284C7]">
            {monthlySavings > 0 ? (
              <NumberTicker value={monthlySavings} prefix="₹" suffix="/mo" />
            ) : (
              '4+ washes saves big'
            )}
          </span>
        </div>
      </section>

      {/* Smooth FAQ Accordion */}
      <section className="space-y-2">
        <h2 className="text-[13px] font-bold text-[#0F172A]">Club FAQs</h2>
        {MEMBERSHIP_FAQS.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={faq.q} className="m3-card overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                className="tap-feedback flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="text-xs font-bold text-[#0F172A]">{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#0284C7]' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-100 px-4 pb-3 pt-2.5 text-xs leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </section>
    </motion.div>
  );
}
