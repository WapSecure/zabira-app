This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


Zabira Financial Platform 

📋 Project Overview
Zabira is a modern financial platform for trading cryptocurrencies, gift cards, and bill payments. The application features a complete onboarding flow, dashboard with real-time trading information, and responsive design for all devices.

🚀 Technology Stack
Frontend Framework: Next.js 16.1.1

Styling: Tailwind CSS 3.4.19

State Management: Zustand 5.0.9

Form Handling: React Hook Form 7.70.0 + Zod 4.3.5

UI Components: Radix UI Primitives

Icons: Lucide React 0.562.0

TypeScript: 5.0.0

Package Manager: npm

📁 Project Structure


zabira-app/
├── app/                          # Next.js 13+ App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Signup/Auth page
│   └── dashboard/               # Dashboard routes
│       ├── layout.tsx           # Dashboard layout with sidebar
│       └── page.tsx             # Dashboard main page
├── components/
│   ├── auth/                    # Authentication components
│   │   ├── AuthLayout.tsx       # Auth page layout
│   │   ├── OTPFlow.tsx          # OTP verification flow
│   │   └── PasswordStrength.tsx # Password validation component
│   ├── dashboard/               # Dashboard components
│   │   ├── DashboardHeader.tsx  # Top navigation header
│   │   ├── DashboardSidebar.tsx # Sidebar navigation
│   │   ├── MobileBottomNav.tsx  # Mobile bottom navigation
│   │   ├── TotalBalanceCard.tsx # Balance display card
│   │   ├── TopTradedCard.tsx    # Top traded assets
│   │   ├── PaymentsSection.tsx  # Payment methods
│   │   ├── SliderBanner.tsx     # Promotional banner
│   │   ├── RecentTransactions.tsx # Transaction history
│   │   ├── MerchantCard.tsx     # Merchant signup card
│   │   └── ReferEarnCard.tsx    # Referral program card
│   ├── onboarding/              # Onboarding components
│   │   ├── OnboardingModal.tsx  # Main onboarding modal
│   │   ├── PhoneVerification.tsx # Phone verification step
│   │   ├── OTPVerification.tsx  # OTP verification
│   │   └── PersonalInfoForm.tsx # Personal info form
│   ├── shared/                  # Shared components
│   │   ├── ActionButtonGroup.tsx # Check Rates/Get Help buttons
│   │   ├── SuccessScreen.tsx    # Success state component
│   │   └── NDPRBadge.tsx        # Compliance badge
│   ├── ui/                      # UI components
│   │   ├── button.tsx           # Button component
│   │   ├── input.tsx            # Input component
│   │   ├── dialog.tsx           # Modal dialog
│   │   ├── card.tsx             # Card component
│   │   ├── circular-progress.tsx # Circular progress indicator
│   │   ├── currency-selector.tsx # Currency selection
│   │   ├── otp-input.tsx        # OTP input component
│   │   └── icons.tsx            # Icon components
│   └── providers/               # Context providers
│       └── Providers.tsx        # App providers wrapper
├── store/                       # Zustand stores
│   └── auth.store.ts            # Authentication store
├── lib/                         # Utilities and constants
│   ├── utils.ts                 # Utility functions
│   ├── constants.ts             # App constants
│   └── validation.ts            # Zod validation schemas
├── hooks/                       # Custom React hooks
│   └── use-toast.ts             # Toast notification hook
├── public/                      # Static assets
│   ├── img/                     # Image assets
│   │   └── authBanner.webp      # Auth page banner
│   └── favicon.ico              # Favicon
├── styles/                      # Global styles
│   └── globals.css              # Global CSS with Tailwind
└── package.json                 # Dependencies and scripts


🔧 Setup & Installation
Prerequisites
Node.js 18.17 or later

npm 9.x or later

Git

Local Development Setup
Clone the repository

git clone <repository-url>
cd zabira-app

Install dependencies

npm install

Run development server

npm run dev

The app will be available at http://localhost:3000

Build for production

npm run build
npm start

🎨 Design System
Colors
Primary Blue: #0044EE

Accent: #299BFF

Error: #EF4444

Success: #10B981

Background: #EDEDED

Text Primary: #1A1A1A

Text Secondary: #1A1A1A5C (60% opacity)

Typography
Font Family: Geist Sans

Base Font Size: 16px

Line Height: 1.5

Breakpoints
Mobile: < 768px

Tablet: 768px - 1024px

Desktop: > 1024px

📱 Responsive Features
Mobile (0-767px)
Hamburger menu for navigation

Bottom navigation bar

Stacked card layouts

Touch-friendly button sizes

Simplified tables with card views

Optimized font sizes

Tablet (768px-1024px)
3-column payment grid

Side-by-side dashboard cards

Full table views for transactions

Larger touch targets

Adaptive spacing

Desktop (>1024px)
Persistent sidebar navigation

6-column payment grid

Full-width banners

Detailed transaction tables

Hover states and interactions

🔐 Authentication Flow
Signup Page (/)

Email, password, and referral code inputs

Password strength validation

Terms acceptance checkbox

Google/Apple OAuth options

OTP Verification

Email verification code

Resend functionality

Success state handling

Onboarding Process (6 Steps)

Email verification ✓ (auto-completed)

Phone verification

Personal information

KYC upgrade

2FA enablement

First transaction

💼 Dashboard Features
Main Dashboard
Total Balance Card: Currency conversion, show/hide balance, withdrawal/deposit/swap actions

Top Traded Assets: Real-time crypto/stock performance with percentage changes

Payments Section: 6 payment methods with icons and descriptions

Promotional Slider: Auto-rotating banners with navigation

Recent Transactions: Filterable transaction history with status indicators

Do More Section: Merchant signup and referral program cards

Navigation
Desktop: Persistent sidebar with menu items, referral section, and app download QR

Mobile: Bottom navigation bar with 4 main actions + "More" dropdown

Header: User greeting, notification bell, action buttons (Check Rates/Get Help)

🎯 Key Components
1. ActionButtonGroup
Reusable component for "Check Rates" and "Get Help" buttons used in AuthLayout and DashboardHeader.

2. CircularProgress
Custom circular progress indicator with configurable size, stroke width, and color.

3. OnboardingModal
Multi-step modal with progress tracking, step completion, and success screens.

4. CurrencySelector
Interactive currency selection component with real-time conversion rates.

5. OTPInput
Six-digit OTP input with auto-focus and validation.

📊 State Management
Auth Store (Zustand)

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

User Interface

interface User {
  email: string
  phoneNumber?: string
  username?: string
  firstName?: string
  lastName?: string
  onboardingCompleted: boolean
  onboardingStep: number 
}

🧪 Testing
The project includes testing libraries setup:

@testing-library/react for component testing

@testing-library/jest-dom for DOM assertions

@types/jest for TypeScript support

Run tests:

npm test

📦 Dependencies
Core Dependencies
Next.js 16.1.1: React framework with App Router

React 19.2.3: UI library

Tailwind CSS 3.4.19: Utility-first CSS framework

TypeScript 5: Type safety

UI & Styling
Radix UI: Accessible UI primitives (Dialog, Toast, Select, etc.)

Lucide React: Icon library

Class Variance Authority: For variant-based styling

Tailwind Merge: Utility for merging Tailwind classes

Form & Validation
React Hook Form: Form state management

Zod: Schema validation

@hookform/resolvers: Zod integration for React Hook Form

State & Utilities
Zustand: State management

Date-fns: Date manipulation

Sonner: Toast notifications