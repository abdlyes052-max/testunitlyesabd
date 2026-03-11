const request = require("supertest");
const app = require("../../src/app");

describe("GET /api/products", () => {
  test("devrait retourner la liste des produits avec status 200", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("chaque produit devrait avoir les propriétés id, name, price, category", async () => {
    const res = await request(app).get("/api/products");
    const product = res.body[0];
    expect(product).toHaveProperty("id");
    expect(product).toHaveProperty("name");
    expect(product).toHaveProperty("price");
    expect(product).toHaveProperty("category");
  });
});

describe("GET /api/products/:id", () => {
  test("devrait retourner un produit existant avec status 200", async () => {
    const res = await request(app).get("/api/products/1");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("id");
  });

  test("devrait retourner 404 pour un produit inexistant", async () => {
    const res = await request(app).get("/api/products/9999");
    expect(res.status).toBe(404);
  });

  test("le produit retourné devrait avoir le bon ID", async () => {
    const res = await request(app).get("/api/products/2");
    expect(res.body.id).toBe(2);
  });
});

describe("POST /api/products", () => {
  test("devrait créer un produit avec status 201", async () => {
    const newProduct = { name: "Clavier RGB", price: 79.99, category: "informatique" };
    const res = await request(app).post("/api/products").send(newProduct);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Clavier RGB");
  });

  test("devrait retourner 400 si les données sont invalides", async () => {
    const res = await request(app).post("/api/products").send({ name: "" });
    expect(res.status).toBe(400);
  });

  test("le produit créé devrait avoir un ID auto-généré", async () => {
    const res = await request(app).post("/api/products").send({ name: "Souris", price: 29.99, category: "informatique" });
    expect(typeof res.body.id).toBe("number");
  });
});

describe("DELETE /api/products/:id", () => {
  test("devrait supprimer un produit existant avec status 200", async () => {
    const res = await request(app).delete("/api/products/1");
    expect(res.status).toBe(200);
  });

  test("devrait retourner 404 pour un produit inexistant", async () => {
    const res = await request(app).delete("/api/products/9999");
    expect(res.status).toBe(404);
  });

  test("BONUS : le produit supprimé ne devrait plus être accessible", async () => {
    const createRes = await request(app).post("/api/products").send({ name: "Produit temporaire", price: 1, category: "test" });
    const productId = createRes.body.id;
    await request(app).delete(`/api/products/${productId}`);
    const getRes = await request(app).get(`/api/products/${productId}`);
    expect(getRes.status).toBe(404);
  });
});