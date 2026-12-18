# Kerb

A smart waste collection and recycling platform. Customers request a pickup, operators collect, weigh and sort the waste, and admins run the service.

**Live website:** https://kerb-phi.vercel.app

**Live API:** https://kerb-server.vercel.app

This is the website, built with Next.js. The API is in [kerb-server](https://github.com/dev-ahsan7/kerb-server).

## What it does

**Customers**

- Request a pickup with waste types, estimated weights, photos, address and a time slot
- Follow every step of a request, and cancel it before the collection
- Pay the final fee by card with Stripe
- See how many kilos were recycled

**Operators**

- See the pickups that were given to them and confirm the time
- Save the real weight of every waste type, which decides the final fee
- Record how much was recycled and at which recycling center

**Admins**

- Approve requests and choose an operator, or reject them with a reason
- Manage waste categories, prices, service areas, recycling centers and operators
- See charts for requests, waste and revenue

Everybody gets notifications on the website. The AI assistant "Ask Kerb" answers questions about waste and recycling.

## The steps of a request

Requested → Approved → Scheduled → Collected → Awaiting payment → Paid → Completed

A request can also be rejected, or cancelled before the collection.

## Built with

- Next.js (App Router), React and TypeScript
- Tailwind CSS, shadcn/ui and Motion
- Better Auth with MongoDB, for email and Google login
- Recharts for the charts
- ImgBB for photo uploads

## Run it locally

You need Node.js 20.19 or newer and a MongoDB database.

1. Set up and start [kerb-server](https://github.com/dev-ahsan7/kerb-server).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill it in.
4. Run `npm run dev` and open http://localhost:3110.

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_API_URI` | Address of kerb-server |
| `MONGODB_URI` | The same database as kerb-server |
| `BETTER_AUTH_SECRET` | A long random text |
| `BETTER_AUTH_URL` | Address of this website |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | For Google login, from the Google Cloud console |
| `IMGBB_API_KEY` | For photo uploads, from api.imgbb.com |

For Google login, add `http://localhost:3110/api/auth/callback/google` as a redirect URI in the Google Cloud console. The live website needs `https://kerb-phi.vercel.app/api/auth/callback/google` too.

## Folders

- `src/app`: the pages. `(site)` is public, `(auth)` is login and register, and `dashboard`, `operator` and `admin` are the three dashboards
- `src/components`: the parts of the pages, sorted by feature
- `src/lib`: login, API calls and small helpers
- `src/proxy.ts`: sends every user to the right dashboard
