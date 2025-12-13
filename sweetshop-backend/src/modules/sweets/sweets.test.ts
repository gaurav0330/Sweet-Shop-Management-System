import request from "supertest";
import app from "../../app";
import prisma from "../../config/db";

import jwt from "jsonwebtoken";
import { cleanDatabase } from "../../test-utils/cleanup";

jest.setTimeout(20000);


describe("Sweeet Module testing (TDD) ", () => {
  let token: string;

  beforeAll(async () => {
    // clean db using utils avoid fk errors
    await cleanDatabase();

    const user = await prisma.user.create({
      data: {
        username: "testuser1",
        password: "hashed_password",
        role: "admin",
      },
    });

    token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET!
    );
  });

  it("should Add new Sweet to it ", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "laddo",
        category: "Indian",
        price: 50,
        quantity: 50,
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("laddo");
  });

  it("Should fectch all the sweets items", async () => {
    const res = await request(app).get("/api/sweets");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("Should Search a sweets by name", async () => {
    const res = await request(app).get("/api/sweets/search?name=laddo");

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // update details of sweets
  it("should update a sweet details", async () => {
    const createRes = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Rasgulla",
        category: "Indian",
        price: 15,
        quantity: 30,
      });

    const sweetId = createRes.body.id;

    const updateRes = await request(app)
      .put(`/api/sweets/${sweetId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        price: 20,
        quantity: 40,
      });

    expect(updateRes.status).toBe(200);
    expect(updateRes.body.price).toBe(20);
    expect(updateRes.body.quantity).toBe(40);
  });

  
  it("should allow admin to delete a sweet", async () => {
    const createRes = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Peda",
        category: "Indian",
        price: 10,
        quantity: 15,
      });

    const sweetId = createRes.body.id;

    const deleteRes = await request(app)
      .delete(`/api/sweets/${sweetId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(deleteRes.status).toBe(204);
  });

  it("should block non-admin from deleting a sweet", async () => {
    const createRes = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Halwa",
        category: "Indian",
        price: 12,
        quantity: 10,
      });

    const sweetId = createRes.body.id;

    const nonAdminToken = jwt.sign(
      { id: 999, role: "user" },
      process.env.JWT_SECRET!
    );

    const res = await request(app)
      .delete(`/api/sweets/${sweetId}`)
      .set("Authorization", `Bearer ${nonAdminToken}`);

    expect(res.status).toBe(403);
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
