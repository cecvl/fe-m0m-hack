// User roles
export const USER_ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  ADMIN: 'admin',
};

// Book conditions
export const BOOK_CONDITIONS = {
  EXCELLENT: 'Excellent',
  GOOD: 'Good',
  FAIR: 'Fair',
  POOR: 'Poor',
};

// Order status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  DISPATCHED: 'dispatched',
  DELIVERED: 'delivered',
  CONFIRMED: 'confirmed',
  DISPUTED: 'disputed',
  REFUNDED: 'refunded',
};

// Payment status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'Success',
  FAILED: 'Failed',
};

// Prices (in KSH)
export const PRICES = {
  MIN_BOOK_PRICE: 100,
  MAX_BOOK_PRICE: 500,
  DELIVERY_CHARGE: 150,
  PLATFORM_FEE_PERCENT: 10, // 10% commission
};

// Routes
export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
  },
  BUYER: {
    HOME: '/buyer',
    LISTINGS: '/buyer/listings',
    LISTING_DETAIL: '/buyer/listings/:id',
    CHECKOUT: '/buyer/checkout/:id',
    ORDERS: '/buyer/orders',
    ORDER_DETAIL: '/buyer/orders/:id',
  },
  SELLER: {
    HOME: '/seller',
    CREATE_LISTING: '/seller/create-listing',
    LISTINGS: '/seller/listings',
    ORDERS: '/seller/orders',
    ORDER_DETAIL: '/seller/orders/:id',
  },
  ADMIN: {
    DASHBOARD: '/admin',
    DELIVERIES: '/admin/deliveries',
    DISPUTES: '/admin/disputes',
  },
};
