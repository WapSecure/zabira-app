"use client";

import {
  ReactNode,
  useState,
  useEffect,
  createContext,
  useContext,
} from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import OnboardingModal from "@/components/onboarding/OnboardingModal";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import { useAuthStore } from "@/store/auth.store";

const OnboardingModalContext = createContext<{
  openOnboardingModal: () => void;
  closeOnboardingModal: () => void;
} | null>(null);

export const useOnboardingModal = () => {
  const context = useContext(OnboardingModalContext);
  if (!context) {
    throw new Error(
      "useOnboardingModal must be used within OnboardingModalProvider"
    );
  }
  return context;
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = useAuthStore();
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (user && !user.onboardingCompleted) {
      const timer = setTimeout(() => {
        setShowOnboarding(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleOpenOnboarding = () => {
    setShowOnboarding(true);
  };

  const handleCloseOnboarding = () => {
    setShowOnboarding(false);
  };

  return (
    <ProtectedRoute>
      <OnboardingModalContext.Provider
        value={{
          openOnboardingModal: handleOpenOnboarding,
          closeOnboardingModal: handleCloseOnboarding,
        }}
      >
        <div className="flex min-h-screen bg-[#EDEDED]">
          {/* Sidebar - Hidden on mobile/tablet */}
          <DashboardSidebar />

          <div className="flex-1 lg:ml-[15%]">
            <DashboardHeader />

            <main className="p-4 md:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                {children}

                <footer className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center">
                  <p className="text-neutral-300 text-sm text-center md:text-left">
                    © Zabira. 2026
                  </p>
                  <div className="flex gap-4 md:gap-6 mt-4 md:mt-0">
                    <button className="text-sm text-neutral-300 hover:text-primary">
                      Privacy Policy
                    </button>
                    <button className="text-sm text-neutral-300 hover:text-primary">
                      Terms of Service
                    </button>
                  </div>
                </footer>
              </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <MobileBottomNav />
          </div>

          {user && !user.onboardingCompleted && showOnboarding && (
            <OnboardingModal
              isOpen={showOnboarding}
              onClose={handleCloseOnboarding}
              onOpen={handleOpenOnboarding}
            />
          )}
        </div>
      </OnboardingModalContext.Provider>
    </ProtectedRoute>
  );
}
