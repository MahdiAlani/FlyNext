# Advanced Flights System (AFS)

A microservice that provides flight data, airline information, and airport data for the FlyNext platform.

## Local Development

Install dependencies:
```bash
npm install
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start the development server:

```bash
npm run dev
```

## Seeding Data

Import airlines and airports:

```bash
node prisma/data/import_data
```

Generate flight data:

```bash
node prisma/data/generate_flights
```
