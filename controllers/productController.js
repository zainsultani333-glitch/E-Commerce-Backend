// controllers/productController.js
import Product from "../models/Product.js";
import mongoose from "mongoose";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, stock, category } = req.body;

    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    const result = await uploadToCloudinary(req.file.buffer, "E-Commerce");

    const product = new Product({
      name,
      price,
      description,
      stock,
      category,
      image: result.secure_url,
      image_public_id: result.public_id
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Validate category if provided
    if (req.body.category && !mongoose.Types.ObjectId.isValid(req.body.category)) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    if (req.file) {
      if (product.image_public_id) await deleteFromCloudinary(product.image_public_id);
      const result = await uploadToCloudinary(req.file.buffer, "E-Commerce");
      product.image = result.secure_url;
      product.image_public_id = result.public_id;
    }

    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.image_public_id) await deleteFromCloudinary(product.image_public_id);

    await product.deleteOne();
    res.json({ message: "Deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getAllProductsAdmin = async (req, res) => {
  const products = await Product.find().populate("category");
  res.json(products);
};

export const getProductsUser = async (req, res) => {
  const products = await Product.find({ stock: { $gt: 0 } }).populate("category");
  res.json(products);
};