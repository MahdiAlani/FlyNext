/**
 * seed_demo.js — Populates the database with realistic demo data for screenshots.
 *
 * Run:   node scripts/seed_demo.js
 * Reset: node scripts/seed_demo.js --reset
 *
 * DO NOT ship this in production. Remove or ignore before deploying.
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();
const RESET = process.argv.includes("--reset");

// ── Cities ──────────────────────────────────────────────
const cities = [
  { city: "Toronto", country: "Canada" },
  { city: "Vancouver", country: "Canada" },
  { city: "Montreal", country: "Canada" },
  { city: "Calgary", country: "Canada" },
  { city: "Ottawa", country: "Canada" },
  { city: "New York", country: "United States" },
  { city: "Los Angeles", country: "United States" },
  { city: "Chicago", country: "United States" },
  { city: "San Francisco", country: "United States" },
  { city: "Miami", country: "United States" },
  { city: "London", country: "United Kingdom" },
  { city: "Paris", country: "France" },
  { city: "Tokyo", country: "Japan" },
  { city: "Dubai", country: "United Arab Emirates" },
  { city: "Sydney", country: "Australia" },
  { city: "Rome", country: "Italy" },
  { city: "Barcelona", country: "Spain" },
  { city: "Berlin", country: "Germany" },
  { city: "Amsterdam", country: "Netherlands" },
  { city: "Singapore", country: "Singapore" },
  { city: "Hong Kong", country: "China" },
  { city: "Seoul", country: "South Korea" },
  { city: "Bangkok", country: "Thailand" },
  { city: "Istanbul", country: "Turkey" },
  { city: "Mexico City", country: "Mexico" },
];

// ── Airports ────────────────────────────────────────────
const airports = [
  { id: "YYZ", code: "YYZ", name: "Toronto Pearson International Airport", city: "Toronto", country: "Canada" },
  { id: "YTZ", code: "YTZ", name: "Billy Bishop Toronto City Airport", city: "Toronto", country: "Canada" },
  { id: "YVR", code: "YVR", name: "Vancouver International Airport", city: "Vancouver", country: "Canada" },
  { id: "YUL", code: "YUL", name: "Montréal-Trudeau International Airport", city: "Montreal", country: "Canada" },
  { id: "YYC", code: "YYC", name: "Calgary International Airport", city: "Calgary", country: "Canada" },
  { id: "YOW", code: "YOW", name: "Ottawa Macdonald-Cartier International Airport", city: "Ottawa", country: "Canada" },
  { id: "JFK", code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "United States" },
  { id: "LGA", code: "LGA", name: "LaGuardia Airport", city: "New York", country: "United States" },
  { id: "EWR", code: "EWR", name: "Newark Liberty International Airport", city: "New York", country: "United States" },
  { id: "LAX", code: "LAX", name: "Los Angeles International Airport", city: "Los Angeles", country: "United States" },
  { id: "ORD", code: "ORD", name: "O'Hare International Airport", city: "Chicago", country: "United States" },
  { id: "SFO", code: "SFO", name: "San Francisco International Airport", city: "San Francisco", country: "United States" },
  { id: "MIA", code: "MIA", name: "Miami International Airport", city: "Miami", country: "United States" },
  { id: "LHR", code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom" },
  { id: "LGW", code: "LGW", name: "London Gatwick Airport", city: "London", country: "United Kingdom" },
  { id: "CDG", code: "CDG", name: "Charles de Gaulle Airport", city: "Paris", country: "France" },
  { id: "NRT", code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan" },
  { id: "HND", code: "HND", name: "Tokyo Haneda Airport", city: "Tokyo", country: "Japan" },
  { id: "DXB", code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "United Arab Emirates" },
  { id: "SYD", code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia" },
  { id: "FCO", code: "FCO", name: "Leonardo da Vinci-Fiumicino Airport", city: "Rome", country: "Italy" },
  { id: "BCN", code: "BCN", name: "Barcelona-El Prat Airport", city: "Barcelona", country: "Spain" },
  { id: "BER", code: "BER", name: "Berlin Brandenburg Airport", city: "Berlin", country: "Germany" },
  { id: "AMS", code: "AMS", name: "Amsterdam Schiphol Airport", city: "Amsterdam", country: "Netherlands" },
  { id: "SIN", code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore" },
  { id: "HKG", code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "China" },
  { id: "ICN", code: "ICN", name: "Incheon International Airport", city: "Seoul", country: "South Korea" },
  { id: "BKK", code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand" },
  { id: "IST", code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey" },
  { id: "MEX", code: "MEX", name: "Mexico City International Airport", city: "Mexico City", country: "Mexico" },
];

// ── Hotels ──────────────────────────────────────────────
const hotelTemplates = [
  { prefix: "The Grand", rating: 5, stdPrice: 289, dlxPrice: 459, suitePrice: 699 },
  { prefix: "Marriott", rating: 4, stdPrice: 199, dlxPrice: 329, suitePrice: 519 },
  { prefix: "Hilton", rating: 4, stdPrice: 189, dlxPrice: 299, suitePrice: 489 },
  { prefix: "Hyatt Regency", rating: 5, stdPrice: 259, dlxPrice: 419, suitePrice: 649 },
  { prefix: "Holiday Inn", rating: 3, stdPrice: 119, dlxPrice: 179, suitePrice: 259 },
  { prefix: "Four Seasons", rating: 5, stdPrice: 399, dlxPrice: 599, suitePrice: 899 },
  { prefix: "Radisson Blu", rating: 4, stdPrice: 169, dlxPrice: 259, suitePrice: 399 },
  { prefix: "Courtyard by Marriott", rating: 3, stdPrice: 129, dlxPrice: 189, suitePrice: 279 },
  { prefix: "Sheraton", rating: 4, stdPrice: 179, dlxPrice: 289, suitePrice: 449 },
  { prefix: "Westin", rating: 4, stdPrice: 209, dlxPrice: 339, suitePrice: 529 },
  { prefix: "InterContinental", rating: 5, stdPrice: 319, dlxPrice: 489, suitePrice: 749 },
  { prefix: "Novotel", rating: 3, stdPrice: 109, dlxPrice: 169, suitePrice: 249 },
  { prefix: "Best Western", rating: 3, stdPrice: 99, dlxPrice: 149, suitePrice: 219 },
  { prefix: "Boutique Hotel", rating: 4, stdPrice: 159, dlxPrice: 249, suitePrice: 389 },
  { prefix: "Fairmont", rating: 5, stdPrice: 349, dlxPrice: 549, suitePrice: 849 },
];

const streetNames = [
  "King Street", "Queen Street", "Bay Street", "Yonge Street", "Broadway",
  "Fifth Avenue", "Sunset Boulevard", "Michigan Avenue", "Market Street",
  "Champs-Élysées", "Oxford Street", "Via Veneto", "Las Ramblas",
  "Orchard Road", "Sheikh Zayed Road",
];

const amenitySets = {
  standard: ["Wi-Fi", "TV", "Air Conditioning", "Coffee Maker", "Iron"],
  deluxe: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar", "Coffee Maker", "Room Service", "Bathrobe"],
  suite: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar", "Coffee Maker", "Room Service", "Bathrobe", "Living Area", "Kitchen", "Balcony"],
};

async function main() {
  if (RESET) {
    console.log("Resetting demo data...");
    await prisma.notification.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.itinerary.deleteMany();
    await prisma.roomType.deleteMany();
    await prisma.hotel.deleteMany();
    await prisma.airport.deleteMany();
    await prisma.city.deleteMany();
    await prisma.user.deleteMany();
    console.log("All data cleared.");
  }

  // ── Seed cities ─────────────────────────────────────
  const existingCities = await prisma.city.count();
  if (existingCities === 0) {
    await prisma.city.createMany({ data: cities });
    console.log(`Seeded ${cities.length} cities`);
  } else {
    console.log(`Skipping cities (${existingCities} already exist)`);
  }

  // ── Seed airports ───────────────────────────────────
  const existingAirports = await prisma.airport.count();
  if (existingAirports === 0) {
    await prisma.airport.createMany({ data: airports });
    console.log(`Seeded ${airports.length} airports`);
  } else {
    console.log(`Skipping airports (${existingAirports} already exist)`);
  }

  // ── Seed demo user ──────────────────────────────────
  const hashedPw = await bcrypt.hash("Password123!", 10);

  let demoUser = await prisma.user.findUnique({ where: { email: "demo@flynext.com" } });
  if (!demoUser) {
    demoUser = await prisma.user.create({
      data: {
        firstName: "Alex",
        lastName: "Rivera",
        email: "demo@flynext.com",
        password: hashedPw,
        phoneNumber: "+1-416-555-0199",
      },
    });
    console.log("Created demo user: demo@flynext.com / Password123!");
  }

  let hotelOwner = await prisma.user.findUnique({ where: { email: "hotels@flynext.com" } });
  if (!hotelOwner) {
    hotelOwner = await prisma.user.create({
      data: {
        firstName: "Sarah",
        lastName: "Chen",
        email: "hotels@flynext.com",
        password: hashedPw,
        phoneNumber: "+1-604-555-0234",
      },
    });
    console.log("Created hotel owner: hotels@flynext.com / Password123!");
  }

  // ── Seed hotels ─────────────────────────────────────
  const existingHotels = await prisma.hotel.count();
  if (existingHotels === 0) {
    const allCities = await prisma.city.findMany();
    let hotelCount = 0;

    for (const cityRow of allCities) {
      // 2-3 hotels per city
      const numHotels = 2 + Math.floor(Math.random() * 2);
      const shuffled = [...hotelTemplates].sort(() => Math.random() - 0.5);

      for (let i = 0; i < numHotels && i < shuffled.length; i++) {
        const t = shuffled[i];
        const streetNum = 100 + Math.floor(Math.random() * 900);
        const street = streetNames[Math.floor(Math.random() * streetNames.length)];

        await prisma.hotel.create({
          data: {
            ownerId: hotelOwner.id,
            name: `${t.prefix} ${cityRow.city}`,
            logo: "",
            address: `${streetNum} ${street}, ${cityRow.city}`,
            location: cityRow.city,
            rating: t.rating,
            images: [],
            roomType: {
              create: [
                {
                  name: "Standard Room",
                  amenities: amenitySets.standard,
                  pricePerNight: t.stdPrice + Math.floor(Math.random() * 30),
                  images: [],
                  rooms: 15 + Math.floor(Math.random() * 20),
                },
                {
                  name: "Deluxe Room",
                  amenities: amenitySets.deluxe,
                  pricePerNight: t.dlxPrice + Math.floor(Math.random() * 40),
                  images: [],
                  rooms: 8 + Math.floor(Math.random() * 10),
                },
                {
                  name: "Executive Suite",
                  amenities: amenitySets.suite,
                  pricePerNight: t.suitePrice + Math.floor(Math.random() * 50),
                  images: [],
                  rooms: 3 + Math.floor(Math.random() * 5),
                },
              ],
            },
          },
        });
        hotelCount++;
      }
    }
    console.log(`Seeded ${hotelCount} hotels across ${allCities.length} cities`);
  } else {
    console.log(`Skipping hotels (${existingHotels} already exist)`);
  }

  // ── Seed notifications for demo user ────────────────
  const existingNotifs = await prisma.notification.count({ where: { userId: demoUser.id } });
  if (existingNotifs === 0) {
    await prisma.notification.createMany({
      data: [
        {
          userId: demoUser.id,
          title: "Welcome to FlyNext!",
          description: "Start exploring flights and hotels to plan your next trip.",
          isRead: false,
        },
        {
          userId: demoUser.id,
          title: "Flash Sale: 20% Off Hotels",
          description: "Book any hotel in Toronto, Vancouver, or Montreal and save 20% this weekend.",
          isRead: false,
        },
        {
          userId: demoUser.id,
          title: "New Route: Toronto → Tokyo",
          description: "Direct flights now available from Toronto Pearson to Tokyo Narita.",
          isRead: true,
        },
      ],
    });
    console.log("Seeded demo notifications");
  }

  console.log("\nDemo data seeded successfully!");
  console.log("Login with: demo@flynext.com / Password123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
