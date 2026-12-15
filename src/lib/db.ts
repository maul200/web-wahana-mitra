import { db as prismaInstance } from "@/prisma/db";

const globalForPrisma = globalThis as unknown as {
  prisma: typeof prismaInstance | undefined;
};

export const db = globalForPrisma.prisma ?? prismaInstance;

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}