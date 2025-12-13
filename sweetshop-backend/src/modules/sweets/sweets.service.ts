import prisma from "../../config/db";

// create a class for ALl SweetService
export class SweetService {
  //POST Req Method
  async create(data: {
    name: string;
    category: string;
    price: number;
    quantity: number;
  }) {
    return prisma.sweet.create({ data });
  }

  // GET Req Find
  async findAll() {
    return prisma.sweet.findMany();
  }

  //GET Req for Search Particular
  async search(query: any) {
    const { name, category } = query;

    return prisma.sweet.findMany({
      where: {
        ...(name && { name: { contains: name, mode: "insensitive" } }),
        ...(category && {
          category: { contains: category, mode: "insensitive" },
        }),
      },
    });
  }

   async update(
    sweetId: number,
    data: Partial<{
      name: string;
      category: string;
      price: number;
      quantity: number;
    }>
  ) {
    return prisma.sweet.update({
      where: { id: sweetId },
      data,
    });
  }

  // Delete sweet
  async delete(sweetId: number) {
    return prisma.sweet.delete({
      where: { id: sweetId },
    });
  }
}
