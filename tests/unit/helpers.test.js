const {
  generateNextId,
  filterByCategory,
  validateProduct,
  formatPrice,
} = require("../../src/utils/helpers");

describe("generateNextId", () => {
  test("devrait retourner 1 pour un tableau vide", () => {
    const items = [];
    const result = generateNextId(items);
    expect(result).toBe(1);
  });

  test("devrait retourner le max ID + 1", () => {
    const items = [{ id: 1 }, { id: 2 }, { id: 5 }];
    const result = generateNextId(items);
    expect(result).toBe(6);
  });

  test("devrait fonctionner avec un seul élément", () => {
    const items = [{ id: 7 }];
    const result = generateNextId(items);
    expect(result).toBe(8);
  });
});

describe("filterByCategory", () => {
  const testProducts = [
    { id: 1, name: "Laptop", price: 999, category: "informatique" },
    { id: 2, name: "Casque", price: 199, category: "audio" },
    { id: 3, name: "Souris", price: 49, category: "informatique" },
    { id: 4, name: "Enceinte", price: 299, category: "audio" },
  ];

  test("devrait filtrer les produits par catégorie 'audio'", () => {
    const result = filterByCategory(testProducts, "audio");
    expect(result).toHaveLength(2);
  });

  test("devrait retourner un tableau vide si la catégorie n'existe pas", () => {
    const result = filterByCategory(testProducts, "jardinage");
    expect(result).toHaveLength(0);
  });

  test("devrait retourner tous les produits informatique", () => {
    const result = filterByCategory(testProducts, "informatique");
    expect(result).toHaveLength(2);
  });
});

describe("validateProduct", () => {
  test("devrait valider un produit correct", () => {
    const product = { name: "Test", price: 10, category: "tech" };
    const result = validateProduct(product);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("devrait rejeter un produit sans nom", () => {
    const product = { name: "", price: 10, category: "tech" };
    const result = validateProduct(product);
    expect(result.valid).toBe(false);
  });

  test("devrait rejeter un produit avec un prix négatif", () => {
    const product = { name: "Test", price: -5, category: "tech" };
    const result = validateProduct(product);
    expect(result.valid).toBe(false);
  });

  test("devrait rejeter un produit sans catégorie", () => {
    const product = { name: "Test", price: 10, category: "" };
    const result = validateProduct(product);
    expect(result.valid).toBe(false);
  });

  test("devrait lister TOUTES les erreurs d'un produit complètement invalide", () => {
    const product = { name: "", price: -5, category: "" };
    const result = validateProduct(product);
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(3);
  });
});

describe("formatPrice", () => {
  test("devrait formater 29.99 en '29,99 €'", () => {
    const result = formatPrice(29.99);
    expect(result).toBe("29,99 €");
  });

  test("devrait formater 1000 en '1000,00 €'", () => {
    const result = formatPrice(1000);
    expect(result).toBe("1000,00 €");
  });

  test("devrait formater 0 en '0,00 €'", () => {
    const result = formatPrice(0);
    expect(result).toBe("0,00 €");
  });
});