import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { attachDatabasePool } from '@vercel/functions';
import { betterAuth } from 'better-auth';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { jwt } from 'better-auth/plugins';
import { MongoClient, ObjectId } from 'mongodb';
import { beforeCollection } from '@/lib/requests';
import { isName, isPhone } from '@/lib/validate';

const client = new MongoClient(process.env.MONGODB_URI as string, {
  serverSelectionTimeoutMS: 10000,
});
const db = client.db('kerb');

// On Vercel this closes idle connections before the function sleeps
attachDatabasePool(client);

// Vercel can pause a function while it is still connecting. MongoDB does not try
// again after that, so we do. When it is already connected, this does nothing
const connect = () => client.connect().catch(() => client.connect());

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
    before: createAuthMiddleware(async (ctx) => {
      await connect();

      // The forms check these too, but the server must not trust the forms
      const isSignUp = ctx.path === '/sign-up/email';
      if (!isSignUp && ctx.path !== '/update-user') return;

      // The profile page can send only the part that changed
      const { name, phone, image } = ctx.body ?? {};
      if ((isSignUp || name !== undefined) && !isName(name)) {
        throw new APIError('BAD_REQUEST', { message: 'Please enter your full name.' });
      }
      if ((isSignUp || phone !== undefined) && !isPhone(phone)) {
        throw new APIError('BAD_REQUEST', { message: 'Please enter a valid phone number.' });
      }
      // Only photos from our own upload
      if (image && !String(image).startsWith('https://i.ibb.co/')) {
        throw new APIError('BAD_REQUEST', { message: 'Please upload your photo again.' });
      }
    }),
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          // Deactivated users can't log in
          const user = await db
            .collection('user')
            .findOne({ _id: new ObjectId(session.userId) });

          if (user?.isActive === false) {
            throw new APIError('FORBIDDEN', {
              message: 'Your account has been deactivated. Please contact the admin.',
            });
          }
        },
      },
    },
    user: {
      update: {
        // Requests have a copy of the operator's name and phone, for the customer.
        // The old pickups keep what they had
        after: async (user) => {
          if (user.role !== 'operator') return;
          await db.collection('requests').updateMany(
            { operatorId: new ObjectId(user.id), status: { $in: beforeCollection } },
            { $set: { 'operator.name': user.name, 'operator.phone': user.phone } },
          );
        },
      },
    },
  },
  // The Express server checks this token. It only holds the user id,
  // so the role always comes fresh from the database.
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id }) } })],
  advanced: { cookiePrefix: 'kerb' },
});
