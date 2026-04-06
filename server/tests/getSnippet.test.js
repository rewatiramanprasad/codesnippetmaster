// write a unit test for getSnippet controller

import app from "../app.js";
import request from "supertest";

describe("GET /api/snippets", () => {
    it("should get all snippets", async () => {
        const res = await request(app).get("/api/snippets");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});