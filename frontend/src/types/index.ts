export interface User {
  id: string;
  telegramId: number;
  firstName?: string;
  lastName?: string;
  username?: string;
}

export interface OrderAnswers {
  recipientName: string;
  age?: number;
  hobbies: string[];
  praise?: string;
  fromName: string;
  fromRelation?: string;
  deliveryDate?: string;
}

export type OrderStatus = 'draft' | 'paid' | 'rendering' | 'done' | 'failed';

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  templateId: string;
  answers: OrderAnswers;
  price: number;
  currency: string;
  promoCode?: string;
  resultUrl?: string;
  resultThumbnail?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  code: string;
  title: string;
  description: string;
  durationSeconds: number;
  voiceOptions: string[];
  locales: string[];
  previewUrl: string;
  thumbnailUrl?: string;
  price: number;
  category?: 'kids' | 'neutral' | 'humor' | 'adult';
  active: boolean;
}

export interface GenerationJob {
  id: string;
  orderId: string;
  provider: 'external' | 'internal';
  providerJobId?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  retries: number;
  logs?: Record<string, any>;
  startedAt?: string;
  finishedAt?: string;
}

export interface PaymentInvoice {
  invoiceId: string;
  orderId: string;
  amount: number;
  currency: string;
  paymentUrl: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
