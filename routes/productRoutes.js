// routes/productRoutes.js
import express from "express";
import { createProduct, getAllProductsAdmin, getProductsUser, updateProduct, deleteProduct } from "../controllers/productController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import parser from "../utils/cloudinary.js";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/", protect, adminOnly, parser.single("image"), createProduct);
router.put("/:id", protect, adminOnly, parser.single("image"), updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

router.get("/admin", protect, adminOnly, getAllProductsAdmin);
router.get("/", getProductsUser);
router.get("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
});

export default router;