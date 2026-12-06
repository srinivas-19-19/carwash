import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ADDONS,
  BOOKING_VEHICLE_TYPES,
  INITIAL_BOOKINGS,
  SERVICE_LOCATIONS,
  SERVICES,
  calculateServicePrice,
  formatDuration,
  formatIsoDate,
  getBookedSlotsForDate,
  TIME_SLOTS,
} from '../data/servicesData';

const BOOKINGS_STORAGE_KEY = 'veloce_bookings_v2_inr';
const MEMBERSHIP_STORAGE_KEY = 'veloce_membership_v2_inr';

const BookingContext = createContext(null);

function getDefaultDraft(vehicleSize = 'sedan') {
  const todayIso = formatIsoDate(new Date());
  const bookedToday = getBookedSlotsForDate(todayIso, 'studio');
  const firstOpen = TIME_SLOTS.find((slot) => !bookedToday.includes(slot)) || '02:30 PM';
  const matchedVehicleType =
    BOOKING_VEHICLE_TYPES.find((v) => v.sizeId === vehicleSize)?.id || 'Sedan';

  return {
    vehicleType: matchedVehicleType,
    vehicleSize,
    vehicleModel: '',
    licensePlate: '',
    packageId: 'full-signature-detail',
    addonIds: [],
    serviceLocation: 'studio',
    date: todayIso,
    timeSlot: firstOpen,
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    notes: '',
  };
}

function loadStoredBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return INITIAL_BOOKINGS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return INITIAL_BOOKINGS;
  } catch {
    return INITIAL_BOOKINGS;
  }
}

function loadStoredMembership() {
  try {
    const raw = localStorage.getItem(MEMBERSHIP_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(loadStoredBookings);
  const [selectedVehicleSize, setSelectedVehicleSize] = useState('sedan');
  const [draftBooking, setDraftBooking] = useState(() => getDefaultDraft('sedan'));
  const [activeMembership, setActiveMembership] = useState(loadStoredMembership);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [bookings]);

  useEffect(() => {
    try {
      if (activeMembership) {
        localStorage.setItem(MEMBERSHIP_STORAGE_KEY, JSON.stringify(activeMembership));
      } else {
        localStorage.removeItem(MEMBERSHIP_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeMembership]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const syncVehicleSize = useCallback((sizeId) => {
    setSelectedVehicleSize(sizeId);
    const matchingType =
      BOOKING_VEHICLE_TYPES.find((v) => v.sizeId === sizeId)?.id || 'Sedan';
    setDraftBooking((prev) => ({
      ...prev,
      vehicleSize: sizeId,
      vehicleType: matchingType,
    }));
  }, []);

  const updateDraft = useCallback((updates) => {
    setDraftBooking((prev) => {
      const next = { ...prev, ...updates };
      if (updates.vehicleType) {
        const typeObj = BOOKING_VEHICLE_TYPES.find((t) => t.id === updates.vehicleType);
        if (typeObj) {
          next.vehicleSize = typeObj.sizeId;
          setSelectedVehicleSize(typeObj.sizeId);
        }
      }
      return next;
    });
  }, []);

  const resetDraft = useCallback(() => {
    setDraftBooking(getDefaultDraft(selectedVehicleSize));
  }, [selectedVehicleSize]);

  const selectServiceForBooking = useCallback(
    (packageId, sizeOverride) => {
      const targetSize = sizeOverride || selectedVehicleSize;
      const matchingType =
        BOOKING_VEHICLE_TYPES.find((v) => v.sizeId === targetSize)?.id || 'Sedan';
      const pkg = SERVICES.find((s) => s.id === packageId);

      setSelectedVehicleSize(targetSize);
      setDraftBooking((prev) => ({
        ...prev,
        packageId,
        vehicleSize: targetSize,
        vehicleType: matchingType,
      }));

      if (pkg) {
        addToast(`${pkg.name} selected for your booking`, 'success');
      }
    },
    [selectedVehicleSize, addToast]
  );

  const startQuickBooking = useCallback(
    ({ packageId, serviceLocation, date, timeSlot, toastMessage } = {}) => {
      const targetLocation = serviceLocation || 'studio';
      const targetDate = date || formatIsoDate(new Date());
      const bookedForTarget = getBookedSlotsForDate(targetDate, targetLocation);
      const resolvedSlot =
        timeSlot && !bookedForTarget.includes(timeSlot)
          ? timeSlot
          : TIME_SLOTS.find((s) => !bookedForTarget.includes(s)) || '02:30 PM';

      setDraftBooking((prev) => ({
        ...prev,
        ...(packageId ? { packageId } : {}),
        serviceLocation: targetLocation,
        date: targetDate,
        timeSlot: resolvedSlot,
      }));

      if (toastMessage) {
        addToast(toastMessage, 'success');
      }
    },
    [addToast]
  );

  const computeSummary = useCallback((draft) => {
    const pkg = SERVICES.find((s) => s.id === draft.packageId) || SERVICES[0];
    const selectedAddons = ADDONS.filter((a) => draft.addonIds.includes(a.id));
    const locationObj =
      SERVICE_LOCATIONS.find((l) => l.id === draft.serviceLocation) || SERVICE_LOCATIONS[0];

    const packagePrice = calculateServicePrice(pkg.basePrice, draft.vehicleSize);
    const addonsPrice = selectedAddons.reduce((sum, item) => sum + item.price, 0);
    const locationFee = locationObj.fee;
    const totalPrice = packagePrice + addonsPrice + locationFee;

    const totalMinutes =
      pkg.durationMinutes +
      selectedAddons.reduce((sum, item) => sum + item.durationMinutes, 0);

    return {
      pkg,
      selectedAddons,
      locationObj,
      packagePrice,
      addonsPrice,
      locationFee,
      totalPrice,
      totalMinutes,
      durationText: formatDuration(totalMinutes),
    };
  }, []);

  const createBooking = useCallback(
    (finalDraft) => {
      const summary = computeSummary(finalDraft);
      let refNum = Math.floor(1000 + Math.random() * 9000);
      while (bookings.some((b) => b.id === `VAS-${refNum}`)) {
        refNum = Math.floor(1000 + Math.random() * 9000);
      }
      const newId = `VAS-${refNum}`;

      const newBooking = {
        id: newId,
        status: 'Confirmed',
        createdAt: formatIsoDate(new Date()),
        vehicleType: finalDraft.vehicleType,
        vehicleSize: finalDraft.vehicleSize,
        vehicleModel: finalDraft.vehicleModel.trim() || `${finalDraft.vehicleType} Vehicle`,
        licensePlate: finalDraft.licensePlate.trim().toUpperCase(),
        packageId: summary.pkg.id,
        packageName: summary.pkg.name,
        addonIds: summary.selectedAddons.map((a) => a.id),
        addonNames: summary.selectedAddons.map((a) => a.name),
        serviceLocation: finalDraft.serviceLocation,
        date: finalDraft.date,
        timeSlot: finalDraft.timeSlot,
        durationText: summary.durationText,
        totalPrice: summary.totalPrice,
        customerName: finalDraft.customerName.trim(),
        customerPhone: finalDraft.customerPhone.trim(),
        customerEmail: finalDraft.customerEmail.trim(),
        notes: finalDraft.notes.trim(),
      };

      setBookings((prev) => [newBooking, ...prev]);
      addToast(`Reservation ${newId} confirmed`, 'success');
      return newBooking;
    },
    [bookings, computeSummary, addToast]
  );

  const rescheduleBooking = useCallback(
    (bookingId, newDate, newTimeSlot, newLocation) => {
      setBookings((prev) =>
        prev.map((b) => {
          if (b.id !== bookingId) return b;
          const prevFee =
            SERVICE_LOCATIONS.find((l) => l.id === b.serviceLocation)?.fee || 0;
          const nextLocation = newLocation || b.serviceLocation;
          const nextFee =
            SERVICE_LOCATIONS.find((l) => l.id === nextLocation)?.fee || 0;
          return {
            ...b,
            date: newDate,
            timeSlot: newTimeSlot,
            serviceLocation: nextLocation,
            totalPrice: b.totalPrice - prevFee + nextFee,
            status: 'Confirmed',
          };
        })
      );
      addToast(`Booking ${bookingId} rescheduled to ${newTimeSlot}`, 'success');
    },
    [addToast]
  );

  const cancelBooking = useCallback(
    (bookingId) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
      );
      addToast(`Reservation ${bookingId} cancelled`, 'info');
    },
    [addToast]
  );

  const rebookReservation = useCallback(
    (booking) => {
      const todayIso = formatIsoDate(new Date());
      const bookedToday = getBookedSlotsForDate(todayIso, booking.serviceLocation);
      const firstOpen = TIME_SLOTS.find((slot) => !bookedToday.includes(slot)) || '02:30 PM';

      setSelectedVehicleSize(booking.vehicleSize || 'sedan');
      setDraftBooking({
        vehicleType: booking.vehicleType || 'Sedan',
        vehicleSize: booking.vehicleSize || 'sedan',
        vehicleModel: booking.vehicleModel || '',
        licensePlate: booking.licensePlate || '',
        packageId: booking.packageId || 'express-exterior',
        addonIds: booking.addonIds || [],
        serviceLocation: booking.serviceLocation || 'studio',
        date: todayIso,
        timeSlot: firstOpen,
        customerName: booking.customerName || '',
        customerPhone: booking.customerPhone || '',
        customerEmail: booking.customerEmail || '',
        notes: booking.notes || '',
      });
      addToast(`Loaded ${booking.packageName} details into booking wizard`, 'success');
    },
    [addToast]
  );

  const selectMembershipPlan = useCallback(
    (tier, billingCycle) => {
      const price = billingCycle === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
      setActiveMembership({
        id: tier.id,
        name: tier.name,
        billingCycle,
        monthlyRate: price,
        joinedAt: formatIsoDate(new Date()),
      });
      addToast(`${tier.name} (${billingCycle}) club pass activated`, 'success');
    },
    [addToast]
  );

  const upcomingCount = bookings.filter((b) => b.status === 'Confirmed').length;

  return (
    <BookingContext.Provider
      value={{
        bookings,
        upcomingCount,
        selectedVehicleSize,
        syncVehicleSize,
        draftBooking,
        updateDraft,
        resetDraft,
        selectServiceForBooking,
        startQuickBooking,
        computeSummary,
        createBooking,
        rescheduleBooking,
        cancelBooking,
        rebookReservation,
        activeMembership,
        selectMembershipPlan,
        toasts,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}
