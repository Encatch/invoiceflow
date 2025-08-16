// Common types and interfaces for the invoice management system

export interface DashboardStats {
  totalInvoices: number;
  totalRevenue: string;
  pending: number;
  overdue: number;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  sku?: string;
  type: 'product' | 'service';
  price: string;
  unit?: string;
  taxRate?: string;
  category?: string;
  isActive: boolean;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  companyId: string;
  issueDate: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  currency: string;
  subtotal: string;
  taxAmount: string;
  discountAmount: string;
  total: string;
  notes?: string;
  terms?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
  customer?: Customer;
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  invoiceId: string;
  productId?: string;
  description: string;
  quantity: string;
  unitPrice: string;
  taxRate: string;
  lineTotal: string;
  sortOrder: number;
}

export interface Payment {
  id: string;
  paymentNumber: string;
  invoiceId: string;
  customerId: string;
  companyId: string;
  amount: string;
  paymentDate: string;
  method: 'credit_card' | 'bank_transfer' | 'paypal' | 'check' | 'cash';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  reference?: string;
  notes?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
  invoice?: {
    id: string;
    invoiceNumber: string;
  };
  customer?: {
    id: string;
    name: string;
  };
}

export interface Company {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  taxId?: string;
  website?: string;
  currency: string;
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaxRate {
  id: string;
  name: string;
  rate: string;
  description?: string;
  isDefault: boolean;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: 'admin' | 'manager' | 'user';
  companyId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Form types
export interface InvoiceFormData {
  customerId: string;
  dueDate: string;
  notes?: string;
  terms?: string;
  items: LineItemFormData[];
}

export interface LineItemFormData {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
}

export interface CustomerFormData {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
}

export interface ProductFormData {
  name: string;
  description?: string;
  sku?: string;
  type: 'product' | 'service';
  price: string;
  unit?: string;
  taxRate?: string;
  category?: string;
}

export interface PaymentFormData {
  invoiceId: string;
  customerId: string;
  amount: string;
  paymentDate: string;
  method: 'credit_card' | 'bank_transfer' | 'paypal' | 'check' | 'cash';
  reference?: string;
  notes?: string;
}

// Status mappings
export const InvoiceStatusColors = {
  draft: 'bg-gray-100 text-gray-800',
  sent: 'bg-yellow-100 text-yellow-800',
  paid: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
  cancelled: 'bg-red-100 text-red-800',
} as const;

export const PaymentStatusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
  refunded: 'bg-gray-100 text-gray-800',
} as const;

export const PaymentMethodIcons = {
  credit_card: '💳',
  bank_transfer: '🏦',
  paypal: '🌐',
  check: '📄',
  cash: '💵',
} as const;

// Utility types
export type InvoiceStatus = keyof typeof InvoiceStatusColors;
export type PaymentStatus = keyof typeof PaymentStatusColors;
export type PaymentMethod = keyof typeof PaymentMethodIcons;
