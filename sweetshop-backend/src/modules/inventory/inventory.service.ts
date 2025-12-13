import prisma from "../../config/db";

export class InventoryService {

  // Purchase a sweet and decrease quantity
  async purchaseSweet( sweetId: number, userId: number, quantity: number) {
    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId },
    });

    if (!sweet) {
      throw new Error("Sweet not found");
    }

    // Business rule: cannot purchase more than available stock
    if (sweet.quantity < quantity) {
      throw new Error("Insufficient stock");
    }

    // Update sweet quantity
    const updatedSweet = await prisma.sweet.update({
      where: { id: sweetId },
      data: {
        quantity: sweet.quantity - quantity,
      },
    });

    // Record purchase history
    await prisma.purchaseHistory.create({
      data: {
        sweetId,
        userId,
        quantity,
      },
    });

    return updatedSweet;
  }


  // Restock sweet ( only for admin)
  async restockSweet(sweetId: number, quantity: number) {
    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId },
    });

    if (!sweet) {
      throw new Error("Sweet not found");
    }

    return prisma.sweet.update({
      where: { id: sweetId },
      data: {
        quantity: sweet.quantity + quantity,
      },
    });
  }
}
