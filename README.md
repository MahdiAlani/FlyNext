# FlyNext - Full-Stack Travel Booking Platform

> Search flights and hotels, build itineraries, and manage bookings - all in one place.

![Sign In Page](docs/screenshots/flynext1.png)
![Flight Search](docs/screenshots/flynext2.png)
![Hotel Management](docs/screenshots/flynext3.png)
![Checkout](docs/screenshots/flynext4.png)

---

## Features

- **Flight & Hotel Search** - Autocomplete city/airport dropdowns, date pickers, and dynamic filters (price, departure time, duration, layovers, star ratings, amenities)
- **User Accounts & Auth** - JWT-based signup, login, logout, and profile editing with profile picture upload
- **Booking Management** - Create and view itineraries (flights + hotels), cancel bookings, and download PDF invoices
- **Real-Time Flight Data** - Integrates with an Advanced Flights System (AFS) microservice via REST API
- **Accessibility & Theming** - WCAG-compliant semantic HTML, ARIA roles, keyboard navigation, light/dark mode
- **Containerized Deployment** - Docker Compose orchestration for the app, database, flight service, and reverse proxy

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 14 (App Router), React, TailwindCSS, Radix UI, Axios |
| **Backend** | Next.js API Routes, Node.js, Prisma ORM, JWT Authentication |
| **Database** | SQLite (dev) / PostgreSQL (prod) |
| **Flight Service** | Custom AFS microservice (Node.js, Prisma, PostgreSQL) |
| **Infrastructure** | Docker, Docker Compose, Nginx reverse proxy |

---

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js v20+ & npm (for local development)

### Environment Variables


```bash
cp .env.example .env
```

Fill in the values (see `.env.example` for reference).

### Local Development

```bash
cd fly-next
npm install
npx prisma generate
npx prisma migrate dev
node scripts/fetch_initial_afs_data.js
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Docker (Production-like)

```bash
docker-compose up --build
```

This starts the Next.js app, PostgreSQL database, AFS flight service, and Nginx reverse proxy.

---

## Project Structure

```
fly-next/           # Main Next.js application
  app/              # App Router pages & API routes
  components/       # React UI components
  prisma/           # Database schema & migrations
  scripts/          # Seed & setup scripts
afs/                # Advanced Flights System microservice
docker-compose.yaml # Multi-service orchestration
nginx.conf          # Reverse proxy configuration
```

---

## API Endpoints

| Route | Description |
|-------|-------------|
| `/api/auth/*` | Signup, login, profile management |
| `/api/flights/*` | Flight search & booking |
| `/api/hotels/*` | Hotel CRUD, room types, search, availability |
| `/api/bookings/*` | Itinerary management, cancellation, PDF invoices |
| `/api/notifications/*` | User notifications |

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
