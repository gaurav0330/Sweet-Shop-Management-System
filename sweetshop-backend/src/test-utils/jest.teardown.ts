import prisma from "../config/db";

// Prisma disconnects after all tests
afterAll(async () => {
  await prisma.$disconnect();
});
