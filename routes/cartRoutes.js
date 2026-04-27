import express from "express";
import { addToCart, getCart, removeFromCart, decreaseQty } from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", protect, addToCart);
router.get("/", protect, getCart);
router.post("/remove", protect, removeFromCart);
router.post("/decrease", protect, decreaseQty);

export default router;