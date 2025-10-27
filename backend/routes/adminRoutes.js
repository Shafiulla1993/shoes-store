import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { getAllProducts, addProduct, updateProduct, deleteProduct } from "../controllers/adminProductController.js";

const router = express.Router();
router.use(protect);
router.use(adminOnly);

router.get("/products", getAllProducts);
router.post("/products", addProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;
