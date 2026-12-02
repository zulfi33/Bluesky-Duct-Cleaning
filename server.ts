import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export type RequestCategory = 'cleaning_or_inspection' | 'installation_estimate';

export interface InspectionRequestPayload {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  requestType?: RequestCategory;
  isInstallationEstimate?: boolean;
  priceValue?: string | null;
  pricingDisplay?: string;
}

interface RecordedRequest extends InspectionRequestPayload {
  id: string;
  createdAt: string;
  requestType: RequestCategory;
  isInstallationEstimate: boolean;
  priceValue: string | null;
  pricingDisplay: string;
  appointmentConfirmed: false;
}

const CLEANING_SERVICE_PRICES: Record<string, string | null> = {
  'Dryer Vent Cleaning': '$119',
  'HVAC / Air Duct Cleaning': '$179',
  'Chimney Cleaning': '$179',
  'HVAC + Dryer Vent Bundle': '$249',
  'Free Visual Inspection (HVAC, Dryer Vent & Chimney)': null,
};

const VALID_INSTALLATION_SERVICES = new Set([
  'Air Duct Installation',
  'Air Duct Replacement',
  'Dryer Vent Installation',
  'Dryer Vent Replacement',
  'Chimney Installation',
  'Chimney Replacement',
  'Other Installation Request',
]);

const VALID_SERVICES = new Set([
  ...Object.keys(CLEANING_SERVICE_PRICES),
  ...VALID_INSTALLATION_SERVICES,
]);

const recentRequests: RecordedRequest[] = [];

function normalizePreferredTime(rawTime: string): string | null {
  const match = rawTime.trim().match(/^(1[0-2]|0?[1-9]):([0-5][0-9])\s*(AM|PM)$/i);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = match[2];
  const period = match[3].toUpperCase();
  return `${hour}:${minute} ${period}`;
}

function validateAndFormatUsPhone(rawPhone: string): {
  valid: boolean;
  formatted: string;
  error?: string;
} {
  const trimmed = rawPhone.trim();
  if (!trimmed) {
    return { valid: false, formatted: '', error: 'Please enter your US phone number.' };
  }

  let digits = trimmed.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }

  if (digits.length !== 10) {
    return {
      valid: false,
      formatted: '',
      error: 'Please enter a valid 10-digit US phone number.',
    };
  }

  if (digits[0] === '0' || digits[0] === '1' || /^(\d)\1{9}$/.test(digits)) {
    return {
      valid: false,
      formatted: '',
      error: 'Please enter a valid US area code and phone number.',
    };
  }

  return {
    valid: true,
    formatted: `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`,
  };
}

function validateInspectionPayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: InspectionRequestPayload;
} {
  const data = (body ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const phoneRaw = typeof data.phone === 'string' ? data.phone.trim() : '';
  const address = typeof data.address === 'string' ? data.address.trim() : '';
  const city = typeof data.city === 'string' ? data.city.trim() : '';
  const state = typeof data.state === 'string' ? data.state.trim() : '';
  const zipCode = typeof data.zipCode === 'string' ? data.zipCode.trim() : '';
  const serviceRequired =
    typeof data.serviceRequired === 'string' ? data.serviceRequired.trim() : '';
  const preferredDate =
    typeof data.preferredDate === 'string' ? data.preferredDate.trim() : '';
  const preferredTimeRaw =
    typeof data.preferredTime === 'string' ? data.preferredTime.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneCheck = validateAndFormatUsPhone(phoneRaw);
  if (!phoneCheck.valid) {
    errors.phone = phoneCheck.error ?? 'Please enter a valid 10-digit US phone number.';
  }

  if (address.length < 4) {
    errors.address = 'Please enter your street address.';
  }

  if (city.length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (state.length < 2) {
    errors.state = 'Please select or enter your state.';
  }

  if (!/^\d{5}(-\d{4})?$/.test(zipCode)) {
    errors.zipCode = 'Please enter a valid 5-digit US ZIP code.';
  }

  if (!VALID_SERVICES.has(serviceRequired)) {
    errors.serviceRequired = 'Please select a service or free inspection option.';
  }

  if (!preferredDate) {
    errors.preferredDate = 'Please select a preferred date.';
  } else {
    const dateMatch = preferredDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!dateMatch) {
      errors.preferredDate = 'Please enter a valid preferred date.';
    } else {
      const year = Number(dateMatch[1]);
      const month = Number(dateMatch[2]);
      const day = Number(dateMatch[3]);
      const chosen = new Date(year, month - 1, day);
      const isValidCalendarDate =
        chosen.getFullYear() === year &&
        chosen.getMonth() === month - 1 &&
        chosen.getDate() === day;

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (!isValidCalendarDate) {
        errors.preferredDate = 'Please enter a valid preferred date.';
      } else if (chosen < today) {
        errors.preferredDate = 'Preferred date cannot be in the past.';
      }
    }
  }

  const normalizedTime = normalizePreferredTime(preferredTimeRaw);
  if (!preferredTimeRaw) {
    errors.preferredTime = 'Please select a preferred time.';
  } else if (!normalizedTime) {
    errors.preferredTime = 'Please select a valid 12-hour AM/PM preferred time.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const isInstallationEstimate = VALID_INSTALLATION_SERVICES.has(serviceRequired);
  const requestType: RequestCategory = isInstallationEstimate
    ? 'installation_estimate'
    : 'cleaning_or_inspection';
  const priceValue: string | null = isInstallationEstimate
    ? null
    : (CLEANING_SERVICE_PRICES[serviceRequired] ?? null);
  const pricingDisplay = isInstallationEstimate
    ? 'On-Site Estimate — Pricing will be provided following an on-site inspection.'
    : serviceRequired.startsWith('Free Visual Inspection')
      ? 'FREE'
      : (priceValue ?? 'On-Site Estimate');

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      email,
      phone: phoneCheck.formatted,
      address,
      city,
      state,
      zipCode,
      serviceRequired,
      preferredDate,
      preferredTime: normalizedTime!,
      message: message || 'No additional message provided.',
      requestType,
      isInstallationEstimate,
      priceValue,
      pricingDisplay,
    },
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'bluesky-duct-cleaning',
      emailProvider: 'emailjs-client',
    });
  });

  app.post('/api/inspection-requests', (req, res) => {
    const validation = validateInspectionPayload(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        ok: false,
        errors: validation.errors,
        message: 'Please correct the highlighted fields and try again.',
      });
      return;
    }

    const requestId = `BS-${Date.now().toString(36).toUpperCase()}`;
    const createdAt = new Date().toISOString();
    const sanitized = validation.sanitized;
    const isInstallationEstimate = Boolean(sanitized.isInstallationEstimate);
    const requestType: RequestCategory =
      sanitized.requestType ??
      (isInstallationEstimate ? 'installation_estimate' : 'cleaning_or_inspection');
    const priceValue = isInstallationEstimate ? null : (sanitized.priceValue ?? null);
    const pricingDisplay =
      sanitized.pricingDisplay ??
      (isInstallationEstimate
        ? 'On-Site Estimate — Pricing will be provided following an on-site inspection.'
        : 'Listed Rate');

    const record: RecordedRequest = {
      id: requestId,
      createdAt,
      ...sanitized,
      requestType,
      isInstallationEstimate,
      priceValue,
      pricingDisplay,
      appointmentConfirmed: false,
    };

    recentRequests.unshift(record);
    if (recentRequests.length > 50) {
      recentRequests.pop();
    }

    res.status(201).json({
      ok: true,
      id: requestId,
      createdAt,
      requestType,
      isInstallationEstimate,
      priceValue,
      pricingDisplay,
      appointmentConfirmed: false,
      request: record,
    });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`BlueSky Duct Cleaning server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
