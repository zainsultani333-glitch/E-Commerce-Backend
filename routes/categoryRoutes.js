import express from "express";
import {
  createCategory,
  getCategories,
  deleteCategory,
  updateCategory
} from "../controllers/categoryController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ DEBUG middleware (optional)
const logRequest = (req, res, next) => {
  console.log(`📢 ${req.method} ${req.originalUrl}`);
  next();
};

router.post("/", logRequest, protect, adminOnly, createCategory);
router.get("/", logRequest, getCategories);
router.delete("/:id", logRequest, protect, adminOnly, deleteCategory);
router.put("/:id", logRequest, protect, adminOnly, updateCategory);

export default router;