import request from "supertest";
import app from "../../index.js";

describe("Game API Integration Test", () => {
  test("POST /games - validates & inserts", async () => {
    const response = await request(app)
      .post("/games/my-games")
      .send({
        name: "Black Myth Wukong",
        rating: 9
      });

    expect(response.status).toBe(200);
    // expect(response.body.success).toBe(undeif);
  });

  test("POST /games - Joi validation fails", async () => {
    const response = await request(app)
      .post("/games/my-games")
      .send({
        rating: 9
      });

    expect(response.status).toBe(400);
    // expect(response.body.error).toBeDefined();
  });
});
