import request from "supertest"
import app from "../../app"
import prisma from "../../config/db"

import jwt from  "jsonwebtoken"
import { cleanDatabase } from "../../test-utils/cleanup";


describe("Sweeet Module testing (TDD) ",()=>{

    let token : string;

    beforeAll(async ()=>{
        // clean db using utils avoid fk errors
       await cleanDatabase();

        const user = await prisma.user.create({
                data : {
                    username :"testuser1",
                    password : "hashed_password",
                    role : "admin"
                },
        });

        token  = jwt.sign({
            id:user.id,
            role :user.role
        },
    process.env.JWT_SECRET!);
    });


    it("should Add new Sweet to it ",async ()=>{
        const res = await request(app).post("/api/sweets")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name : "laddo",
            category : "Indian",
            price : 50,
            quantity:50,
        });

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.name).toBe("laddo");

    });

    it("Should fectch all the sweets items",async()=>{
        const res = await request(app).get("/api/sweets");
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    it("Should Search a sweets by name",async ()=>{
            const res= await request(app).get("/api/sweets/search?name=laddo");

            expect(res.status).toBe(200);
            expect(res.body.length).toBeGreaterThan(0);
    });

});

afterAll(async () => {
  await prisma.$disconnect();
});
