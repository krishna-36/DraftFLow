import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app";

describe("Authentication", () => {
  it("logs in successfully", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({
        email: "alice@test.com",
        password: "password123",
      });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  it("rejects invalid credentials", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({
        email: "alice@test.com",
        password: "wrong-password",
      });

    expect(response.status).toBe(401);
  });
});