import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Order from "../models/Order";

const router = express.Router();

const uploadDir = "uploads/slips";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    },
});

const upload = multer({ storage });

// ✅ อัปโหลดสลิปและบันทึก URL เข้า order
router.post("/upload/:orderId", upload.single("slip"), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        const fileUrl = `/uploads/slips/${req.file.filename}`;
        const order = await Order.findById(req.params.orderId);

        if (!order) return res.status(404).json({ error: "Order not found" });

        order.paymentSlip = fileUrl;
        order.isPaid = true;
        order.paidAt = new Date();

        await order.save();

        res.json({ message: "Upload success", fileUrl });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
