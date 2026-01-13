'use client'

import { create } from 'zustand'

interface DashboardModalStore {
  isOnboardingModalOpen: boolean
  hasAutoOpened: boolean
  openOnboardingModal: () => void
  closeOnboardingModal: () => void
  markAutoOpened: () => void
  resetAutoOpened: () => void
}

export const useDashboardModal = create<DashboardModalStore>((set) => ({
  isOnboardingModalOpen: false,
  hasAutoOpened: false,
  openOnboardingModal: () => set({ isOnboardingModalOpen: true }),
  closeOnboardingModal: () => set({ isOnboardingModalOpen: false }),
  markAutoOpened: () => set({ hasAutoOpened: true }),
  resetAutoOpened: () => set({ hasAutoOpened: false }),
}))