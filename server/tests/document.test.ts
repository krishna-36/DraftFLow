import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app";

describe("Documents", () => {
  it("creates a document", async () => {
    const loginResponse = await request(app)
      .post("/auth/login")
      .send({
        email: "alice@test.com",
        password: "password123",
      });

    const token = loginResponse.body.token;

    const response = await request(app)
      .post("/documents")
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({
        title: "Test Document",
      });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe(
      "Test Document"
    );
  });

  it("rejects document without title", async () => {
    const loginResponse = await request(app)
      .post("/auth/login")
      .send({
        email: "alice@test.com",
        password: "password123",
      });

    const token = loginResponse.body.token;

    const response = await request(app)
      .post("/documents")
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({});

    expect(response.status).toBe(400);
  });
});