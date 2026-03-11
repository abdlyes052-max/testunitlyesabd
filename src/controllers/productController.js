const products = require("../data/products");
const { generateNextId, validateProduct } = require("../utils/helpers");

const getAllProducts = (req, res) => {
  res.status(200).json(products);
};

const getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Produit non trouvé" });
  }
  res.status(200).json(product);
};

const createProduct = (req, res) => {
  const { name, price, category } = req.body;
  const validation = validateProduct({ name, price, category });
  if (!validation.valid) {
    return res.status(400).json({
      message: "Données invalides",
      errors: validation.errors,
    });
  }
  const newProduct = {
    id: generateNextId(products),
    name,
    price,
    category,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Produit non trouvé" });
  }
  products.splice(index, 1);
  res.status(200).json({ message: "Produit supprimé" });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
};