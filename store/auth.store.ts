import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  email: string
  phoneNumber?: string
  username?: string
  firstName?: string
  lastName?: string
  onboardingCompleted: boolean
  onboardingStep: number 
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
  completeOnboardingStep: (step: number) => void
  markOnboardingComplete: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async (email: string, password: string) => {
        set({ isLoading: true })
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        set({
          user: {
            email,
            onboardingCompleted: false,
            onboardingStep: 0, 
          },
          isAuthenticated: true,
          isLoading: false,
        })
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
      completeOnboardingStep: (step) =>
        set((state) => ({
          user: state.user ? { ...state.user, onboardingStep: step } : null,
        })),
      markOnboardingComplete: () =>
        set((state) => ({
          user: state.user ? { ...state.user, onboardingCompleted: true } : null,
        })),
    }),
    {
      name: 'auth-storage',
    }
  )
)