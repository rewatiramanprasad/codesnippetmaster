import app from "../app.js";
import request from "supertest";

describe("POST /api/snippets", () => {
    it("should create a new snippet", async () => {
        const res = await request(app).post("/api/snippets").send({
            title: "Test Snippet",
            code: "console.log('Hello World');",
            language: "javascript",
            description: "Test Description"
        });
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body).toHaveProperty("title", "Test Snippet");
        expect(res.body).toHaveProperty("code", "console.log('Hello World');");
        expect(res.body).toHaveProperty("language", "javascript");
        expect(res.body).toHaveProperty("description", "Test Description");
    });
});