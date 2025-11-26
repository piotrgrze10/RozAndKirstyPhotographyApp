# Demo

[![Demo Video](https://img.youtube.com/vi/t3aBfo49Wwc/maxresdefault.jpg)](https://www.youtube.com/watch?v=t3aBfo49Wwc)

# Photo App

School photography management system built for Roz & Kristy Photography.

This handles the whole workflow - from scheduling photo sessions to parents buying prints. Has a web admin panel, plus mobile apps for both photographers and parents.

## What's in here

There are 4 parts to this:

**Backend** (`/Backend`)
API server built with Node.js and Express. Uses PostgreSQL for data storage and Prisma as the ORM. Handles auth, payments through Stripe, notifications, and file uploads to Azure blob storage.

**Web app** (`/webpage`) 
React admin dashboard for managing everything - schools, photographers, sessions, payments. Uses Tailwind for styling.

**Photographer app** (`/mobile-app`)
React Native app for photographers. They can scan QR codes, take photos, upload them, and manage their session schedule.

**Parent app** (`/parent-app`)
React Native app where parents can browse their kid's photos and buy prints. Has Stripe integration for payments.

## Running it locally

You'll need:
- Node.js 16+
- PostgreSQL 
- Expo CLI for the mobile apps

Clone it and run each part:

```bash
# Get the code
git clone https://github.com/piotrgrze10/roz-and-kirsty-photoapp.git
cd roz-and-kirsty-photoapp

# Backend
cd Backend
npm install
# Set up your .env file first (see below)
npm run dev

# Web app
cd ../webpage
npm install
npm start

# Photographer app
cd ../mobile-app
npm install
npx expo start

# Parent app
cd ../parent-app
npm install
npx expo start
```

## Config stuff

Create a `.env` file in the Backend folder:

```
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
AZURE_STORAGE_ACCOUNT_NAME=your_azure_account
AZURE_STORAGE_ACCOUNT_KEY=your_azure_key
```

For the mobile apps, set this in your environment:
```
EXPO_PUBLIC_IPCONFIG=your_backend_ip:port
```

## Database

Uses PostgreSQL. Migration files are in `/Backend/sql/` - run them in order by their numbers.

## Tests

Backend:
```bash
cd Backend
npm test                    # everything
npm run test:unit          # just unit tests  
npm run test:integration   # integration tests
```

Frontend:
```bash
cd webpage
npm test
npx playwright test        # end-to-end tests
```

## Tech stack

Backend: Node.js + Express, PostgreSQL with Prisma ORM
Frontend: React with Tailwind CSS
Mobile apps: React Native + Expo (parent app uses TypeScript)
Payments: Stripe
File storage: Azure Blob Storage
Auth: JWT tokens
Testing: Jest for backend, Playwright for frontend E2E

## License

Educational project.


