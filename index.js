import express from "express";
import mongoose from "mongoose";
import 'dotenv/config'
import cors from "cors";
import path from "path";

import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import subscriberRoutes from "./routes/subscriberRoutes.js";


const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));
app.use("/api/cart", cartRoutes);
app.use("/api", subscriberRoutes);
console.log(" Log", process.env.MONGO_URI);


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

app.listen(5000, () => console.log("Server running"));