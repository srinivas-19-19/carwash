import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { BookingProvider } from './context/BookingContext';
import AppTopBar from './components/AppTopBar';
import BottomNavBar from './components/BottomNavBar';
import VehicleSizeSheet from './components/VehicleSizeSheet';
import PackageDetailSheet from './components/PackageDetailSheet';
import NotificationsSheet from './components/NotificationsSheet';
import ToastContainer from './components/ToastContainer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import BookingPage from './pages/BookingPage';
import MembershipPage from './pages/MembershipPage';
import BookingsPage from './pages/BookingsPage';

function AppShell() {
  const location = useLocation();
  const isFullScreenRoute = location.pathname === '/book';

  const [vehicleSheetOpen, setVehicleSheetOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [inspectedPackageId, setInspectedPackageId] = useState(null);

  return (
    <div className="min-h-[100dvh] w-full sm:flex sm:items-center sm:justify-center sm:bg-[#E2E8F0] sm:p-4">
      {/* Mobile Edge-to-Edge / Desktop 430px Flutter Viewport Shell */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F8F9FA] text-[#0F172A] select-none sm:h-[min(860px,calc(100dvh-2rem))] sm:w-[430px] sm:rounded-[36px] sm:border-[6px] sm:border-[#0F172A] sm:shadow-[0_24px_60px_rgba(15,23,42,0.22)]">
        {!isFullScreenRoute && (
          <AppTopBar
            onOpenVehicleSheet={() => setVehicleSheetOpen(true)}
            onOpenNotifications={() => setNotificationsOpen(true)}
          />
        )}

        <main
          className={`no-scrollbar flex-1 ${
            isFullScreenRoute ? 'overflow-hidden' : 'overflow-y-auto overscroll-y-none'
          }`}
        >
          <Routes>
            <Route
              path="/"
              element={<HomePage onInspectPackage={(id) => setInspectedPackageId(id)} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onInspectPackage={(id) => setInspectedPackageId(id)} />}
            />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {!isFullScreenRoute && <BottomNavBar />}

        <ToastContainer />

        <VehicleSizeSheet
          isOpen={vehicleSheetOpen}
          onClose={() => setVehicleSheetOpen(false)}
        />

        <NotificationsSheet
          isOpen={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
        />

        <PackageDetailSheet
          packageId={inspectedPackageId}
          onClose={() => setInspectedPackageId(null)}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </BookingProvider>
    </MotionConfig>
  );
}
