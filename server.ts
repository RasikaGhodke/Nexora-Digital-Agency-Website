import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Enquiry records stay strictly outside public/ and dist/
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

interface EnquiryRecord {
  id: string;
  fullName: string;
  businessName: string;
  mobileNumber: string;
  email: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  submittedAt: string;
}

const ALLOWED_SERVICES = new Set([
  'Website Design & Development',
  'Landing Page Creation',
  'Graphic Designing',
  'Branding',
  'Other',
]);

// Simple in-memory sliding-window rate limiter per IP
const rateLimitStore = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function ensureStorageReady(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readEnquiries(): EnquiryRecord[] {
  ensureStorageReady();
  const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeEnquiriesAtomic(records: EnquiryRecord[]): void {
  ensureStorageReady();
  const tempPath = path.resolve(
    DATA_DIR,
    `.enquiries.${process.pid}.${Date.now()}.tmp`
  );
  // Confine resolved path strictly inside DATA_DIR
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  fs.writeFileSync(tempPath, JSON.stringify(records, null, 2), 'utf8');
  fs.renameSync(tempPath, ENQUIRIES_FILE);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Minimal security headers compatible with iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        return res.status(429).json({
          success: false,
          message:
            'Too many enquiries submitted from this connection. Please try again in 15 minutes or reach out directly on WhatsApp.',
        });
      }

      const body = req.body && typeof req.body === 'object' ? req.body : {};

      // Honeypot spam trap — bots typically fill hidden fields
      const honeypot = sanitizeText(body.website, 200);
      if (honeypot.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Your submission could not be processed. Please try again.',
        });
      }

      // Basic dwell-time check to deter instant automated form spam
      const formLoadedAt = Number(body.formLoadedAt);
      if (
        Number.isFinite(formLoadedAt) &&
        formLoadedAt > 0 &&
        Date.now() - formLoadedAt < 1200
      ) {
        return res.status(400).json({
          success: false,
          message: 'Please take a moment to review your details before submitting.',
        });
      }

      const fullName = sanitizeText(body.fullName, 120);
      const businessName = sanitizeText(body.businessName, 140);
      const mobileNumber = sanitizeText(body.mobileNumber, 25);
      const email = sanitizeText(body.email, 160).toLowerCase();
      const serviceRequired = sanitizeText(body.serviceRequired, 80);
      const projectBudget = sanitizeText(body.projectBudget, 80);
      const projectDescription = sanitizeText(body.projectDescription, 2000);

      const errors: Record<string, string> = {};

      if (fullName.length < 2) {
        errors.fullName = 'Please enter your full name.';
      }

      const digitsOnly = mobileNumber.replace(/[^\d]/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        errors.mobileNumber =
          'Please enter a valid mobile number (10 to 15 digits).';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        errors.email = 'Please enter a valid email address.';
      }

      if (!ALLOWED_SERVICES.has(serviceRequired)) {
        errors.serviceRequired = 'Please select a service from the list.';
      }

      if (projectDescription.length < 10) {
        errors.projectDescription =
          'Please share at least a brief description of your project (10+ characters).';
      }

      if (Object.keys(errors).length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        });
      }

      const referenceId = `NX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const record: EnquiryRecord = {
        id: referenceId,
        fullName,
        businessName,
        mobileNumber,
        email,
        serviceRequired,
        projectBudget,
        projectDescription,
        submittedAt: new Date().toISOString(),
      };

      const existing = readEnquiries();
      existing.push(record);
      writeEnquiriesAtomic(existing);

      return res.status(201).json({
        success: true,
        referenceId,
        message:
          'Thank you! Your enquiry has been saved securely. Rasika from NEXORA Digital Agency will contact you shortly.',
      });
    } catch {
      return res.status(500).json({
        success: false,
        message:
          'We could not save your enquiry right now. Please try again or contact us directly on WhatsApp.',
      });
    }
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        return res.status(404).json({ success: false, message: 'Not found' });
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NEXORA Digital Agency server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
