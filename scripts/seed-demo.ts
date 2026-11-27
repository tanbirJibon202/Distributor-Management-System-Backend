/**
 * Seeds the demo branches, staff, products, stock and shops into whatever
 * database DATABASE_URL points at — including production, which never seeds
 * on boot. Every step is an upsert, so running it twice changes nothing.
 *
 *   DATABASE_URL="<production url>" npm run seed:demo
 *
 * Creates (among others) the accounts the frontend's one-click demo login uses:
 *   manager.dhaka@dms.com / Manager123!   (Branch Manager, Dhaka Central)
 *   sr1@dms.com           / FieldSr123!   (Field SR, Dhaka Central)
 */
import { prisma } from '../src/app/lib/prisma.js';
import { seedDemoData } from '../src/app/utils/seed.js';

await seedDemoData({ force: true });
await prisma.$disconnect();
