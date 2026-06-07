import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app";

describe("Sharing", () => {
  it("shares a document with another user", async () => {
    const loginResponse = await request(app)
      .post("/auth/login")
      .send({
        email: "alice@test.com",
        password: "password123",
      });

    const token = loginResponse.body.token;

    const documentResponse = await request(app)
      .post("/documents")
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({
        title: "Shared Test Document",
      });

    const documentId =
      documentResponse.body.id;

    const shareResponse = await request(app)
      .post(
        `/documents/${documentId}/share`
      )
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({
        email: "bob@test.com",
      });

    expect(
      shareResponse.status
    ).toBe(201);
  });
});