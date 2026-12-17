import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { betterAuth } from 'better-auth';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { MongoClient } from 'mongodb';
import { isPhone } from '@/lib/validate';

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db('kerb');

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      phone: { type: 'string', required: false },
      // input: false means nobody can send a role, so every new account is a customer
      role: { type: 'string', defaultValue: 'customer', input: false },
      isActive: { type: 'boolean', defaultValue: true, input: false },
    },
  },
  hooks: {
    // The register form checks these too, but the server must not trust the form
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== '/sign-up/email') return;

      if (typeof ctx.body?.name !== 'string' || !ctx.body.name.trim()) {
        throw new APIError('BAD_REQUEST', { message: 'Please enter your full name.' });
      }
      if (!isPhone(ctx.body.phone)) {
        throw new APIError('BAD_REQUEST', { message: 'Please enter a valid phone number.' });
      }
    }),
  },
  advanced: { cookiePrefix: 'kerb' },
});
