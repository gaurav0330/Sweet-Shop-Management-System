import request from "supertest";
import app from "../../app";
import prisma from "../../config/db";

import jwt from "jsonwebtoken";

    describe("Inventory Module (TDD)", () => {
        let adminToken: string;
        let userToken: string;
        let sweetId: number;

    beforeAll(async () => {
        await prisma.purchaseHistory.deleteMany();
        await prisma.sweet.deleteMany();
        await prisma.user.deleteMany();

        const admin = await prisma.user.create({
        data: {
            username: "admin",
            password: "hashed",
            role: "admin",
        },
        });

        const user = await prisma.user.create({
        data: {
            username: "user",
            password: "hashed",
            role: "user",
        },
        });

        adminToken = jwt.sign(
        { id: admin.id, role: admin.role },
        process.env.JWT_SECRET!
        );

        userToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET!
        );

        const sweet = await prisma.sweet.create({
        data: {
            name: "Barfi",
            category: "Indian",
            price: 25,
            quantity: 10,
        },
        });

        sweetId = sweet.id;
    });



    it("should allow a user to purchase a sweet and reduce quantity of sweet", async () => {
        const res = await request(app).post(`/api/sweets/${sweetId}/purchase`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ quantity: 2 });

        expect(res.status).toBe(200);
        expect(res.body.quantity).toBe(8);
    });



    it("should not allow purchase if stock is insufficient", async () => {
        const res = await request(app).post(`/api/sweets/${sweetId}/purchase`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ quantity: 100 });

        expect(res.status).toBe(400);
        expect(res.body.error).toBe("Insufficient stock");
    });



    it("should allow admin to restock a sweet", async () => {
        const res = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ quantity: 20 });

        expect(res.status).toBe(200);
        expect(res.body.quantity).toBe(28);
    });



    it("should block non-admin users from restocking", async () => {
        const res = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ quantity: 10 });

        expect(res.status).toBe(403);
    });
});
