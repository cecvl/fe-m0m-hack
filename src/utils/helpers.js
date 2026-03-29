import { format, formatDistance } from 'date-fns';

// Format currency (KSH)
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
  }).format(price);
};

// Format phone number
export const formatPhone = (phone) => {
  // Remove any non-digit characters
  const digits = phone.replace(/\D/g, '');
  // Handle both +254 and 0 format
  if (digits.length === 12 && digits.startsWith('254')) {
    return '+' + digits;
  }
  if (digits.length === 10 && digits.startsWith('7')) {
    return '+254' + digits;
  }
  if (digits.length === 9) {
    return '+254' + digits;
  }
  return phone;
};

// Format date
export const formatDate = (date) => {
  return format(new Date(date), 'MMM dd, yyyy');
};

// Format date and time
export const formatDateTime = (date) => {
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};

// Format relative time (e.g., "2 hours ago")
export const formatRelativeTime = (date) => {
  return formatDistance(new Date(date), new Date(), { addSuffix: true });
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Validate phone number
export const isValidPhone = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length >= 9 && cleanPhone.length <= 12;
};

// Validate ISBN
export const isValidISBN = (isbn) => {
  const cleanISBN = isbn.replace(/[\s-]/g, '');
  return /^(?:ISBN(?:-1[03])?[ -]?)?(?=[-0-9 ]{10}(?:[ -]?[0-9X])?$|\d{9}[0-9X]$)/.test(cleanISBN);
};

// Calculate total price (book price + delivery)
export const calculateTotalPrice = (bookPrice, deliveryCharge = 150) => {
  return bookPrice + deliveryCharge;
};

// Calculate platform commission
export const calculateCommission = (price, commissionPercent = 10) => {
  return (price * commissionPercent) / 100;
};

// Calculate seller payout
export const calculateSellerPayout = (bookPrice, commissionPercent = 10) => {
  return bookPrice - calculateCommission(bookPrice, commissionPercent);
};
