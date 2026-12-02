import emailjs, { type StorageProvider } from '@emailjs/browser';

export const EMAILJS_CONFIG = {
  serviceId:
    import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || 'service_ir2zyij',
  contactTemplateId:
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || 'template_mtm13vr',
  publicKey:
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || 'LOj61lHOqr7gsHR6J',
} as const;

export interface EmailJsBookingTemplateParams {
  full_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  service: string;
  price: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
}

// In-memory rate-limit storage provider so customer activity is never persisted to localStorage
const memoryRateLimitStore = new Map<string, string>();

const memoryStorageProvider: StorageProvider = {
  get: async (key: string) => memoryRateLimitStore.get(key) ?? null,
  set: async (key: string, value: string) => {
    memoryRateLimitStore.set(key, value);
  },
  remove: async (key: string) => {
    memoryRateLimitStore.delete(key);
  },
};

export async function sendBookingContactEmail(
  params: EmailJsBookingTemplateParams
) {
  // Triggers ONLY the Contact Us template (Customer Auto Reply is linked in EmailJS dashboard)
  return emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.contactTemplateId,
    params as unknown as Record<string, unknown>,
    {
      publicKey: EMAILJS_CONFIG.publicKey,
      limitRate: {
        id: 'bluesky-booking-contact',
        throttle: 8000,
      },
      storageProvider: memoryStorageProvider,
    }
  );
}
