export interface Transaction {
    id: string
    channel: 'Giftcard Sell' | 'Crypto Sell' | 'Airtime' | 'Data' | 'Fiat'
    type: 'Deposit' | 'Withdrawal'
    amount: string
    fee: string
    total: string
    referenceId: string
    status: 'success' | 'pending' | 'cancelled'
    date: string
    time: string
  }
  
  export interface TopTradedAsset {
    id: string
    name: string
    symbol: string
    change: number
    logo: string
  }
  
  export interface PaymentOption {
    id: string
    title: string
    subtitle: string
    icon: string
  }
  
  export const mockTransactions: Transaction[] = [
    {
      id: '1',
      channel: 'Giftcard Sell',
      type: 'Deposit',
      amount: '1,500.00 NGN',
      fee: '0.00',
      total: '1,500.00',
      referenceId: '202734856385823593758',
      status: 'success',
      date: 'Nov 5, 2027',
      time: '03:34:52 PM',
    },
    // Add more mock transactions...
  ]
  
  export const mockTopTradedAssets: TopTradedAsset[] = [
    {
      id: '1',
      name: 'Bitcoin',
      symbol: 'BTC',
      change: 0.54,
      logo: '₿',
    },
    // Add more assets...
  ]
  
  export const mockPaymentOptions: PaymentOption[] = [
    {
      id: '1',
      title: 'Giftcard',
      subtitle: 'Trade giftcards easily and fast.',
      icon: '🎁',
    },
    // Add more options...
  ]
  
  export const mockDashboardData = {
    totalBalance: '10,254.02',
    currency: 'USD',
    onboardingProgress: 4,
  }