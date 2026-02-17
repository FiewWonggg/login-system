import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  searchProducts,
  getAdminDashboard,
} from "../controllers/productController";

import { protect } from "../middleware/authMiddleware";
import { admin } from "../middleware/adminMiddleware";


const router = express.Router();

// -----------------------------------------------------------------
// A. Routes ที่ต้องมาก่อน Routes ที่มี Parameter (:id)
// -----------------------------------------------------------------

// ✅ Admin Dashboard (ต้องอยู่ข้างบนเพื่อไม่ให้ชนกับ router.get('/:id'))
// GET /api/products/admin/dashboard - ต้องเป็น Admin
router.get("/admin/dashboard", protect, admin, getAdminDashboard); 

// ✅ ค้นหาสินค้า (ต้องอยู่ข้างบนเพื่อไม่ให้ชนกับ router.get('/:id'))
// GET /api/products/search
router.get("/search", searchProducts);

// -----------------------------------------------------------------
// B. Routes ทั่วไปและ Admin CRUD
// -----------------------------------------------------------------

// POST /api/products - สร้างสินค้าใหม่ (Admin Only)
router.post("/", protect, admin, createProduct); // <-- เพิ่ม admin Middleware

// GET /api/products - ดึงสินค้าทั้งหมด (Client)
router.get("/", getProducts); 

// -----------------------------------------------------------------
// C. Routes ที่มี Parameter (:id)
// -----------------------------------------------------------------

// PUT /api/products/:id - อัปเดตสินค้า (Admin Only)
router.put("/:id", protect, admin, updateProduct); // <-- เพิ่ม admin Middleware

// DELETE /api/products/:id - ลบสินค้า (Admin Only)
router.delete("/:id", protect, admin, deleteProduct); // <-- เพิ่ม admin Middleware

// POST /api/products/:id/reviews - รีวิวสินค้า (User Login Required)
router.post("/:id/reviews", protect, addProductReview);

// GET /api/products/:id - ดึงสินค้าตาม ID (Client)
router.get("/:id", getProductById);


export default router;