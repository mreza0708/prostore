import { neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '@prisma/client';
import ws from 'ws';

// تنظیم WebSocket برای Neon
neonConfig.webSocketConstructor = ws;

// دریافت connection string از متغیر محیطی
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// ایجاد adapter PrismaNeon با connection string
const adapter = new PrismaNeon({ connectionString });

// ایجاد PrismaClient با adapter و افزودن transformer برای price و rating
export const prisma = new PrismaClient({ adapter }).$extends({
  result: {
    product: {
      price: {
        compute(product) {
          return product.price.toString();
        },
      },
      rating: {
        compute(product) {
          return product.rating.toString();
        },
      },
    },
  },
});
