import prisma from "../config/db";

//  Cleans database in correct order to avoid FK constraint violations

export const cleanDatabase = async () => {
  await prisma.purchaseHistory.deleteMany({});
  await prisma.sweet.deleteMany({});
  await prisma.user.deleteMany({});
};
