const generateNextId = (items) => {
  if (items.length === 0) return 1;
  const ids = items.map(item => item.id);
  return Math.max(...ids) + 1;
};

const filterByCategory = (products, category) => {
  return products.filter(product => product.category === category);
};

const validateProduct = (product) => {
  const errors = [];
  if (!product.name || product.name.trim() === "") {
    errors.push("Le nom est requis");
  }
  if (product.price === undefined || typeof product.price !== "number" || product.price <= 0) {
    errors.push("Le prix doit etre un nombre positif");
  }
  if (!product.category || product.category.trim() === "") {
    errors.push("La categorie est requise");
  }
  return {
    valid: errors.length === 0,
    errors,
  };
};

const formatPrice = (price) => {
  return price.toFixed(2).replace(".", ",") + " €";
};

module.exports = {
  generateNextId,
  filterByCategory,
  validateProduct,
  formatPrice,
};