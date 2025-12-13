import request from "supertest";
import app from "../../app";
import prisma from "../../config/db";

import { cleanDatabase } from "../../test-utils/cleanup";

jest.setTimeout(20000);

describe("Auth Module (TDD)", () => {
  beforeAll(async () => {
    // Clear DB before tests via utils 
   await cleanDatabase();
  });

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "gaurav",
        password: "123456"
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("message", "User registered successfully");
  });

  it("should login a registered user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        username: "gaurav",
        password: "123456"
      });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });
});
