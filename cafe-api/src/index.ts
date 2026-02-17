import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";
import orderRoutes from "./routes/orderRoutes";
import paymentRoutes from "./routes/paymentRoutes";
import path from "path";
import fs from "fs";
import { Request, Response } from "express";
import multer, { StorageEngine } from "multer";


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("🏃‍♂️ Sneaker API running with Auth system!");
});

app.use("/api/auth", authRoutes);

// เส้นทางสำหรับสินค้า
app.use("/api/products", productRoutes);

// เส้นทางสำหรับตะกร้าสินค้าและคำสั่งซื้อ
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// เส้นทางสำหรับการชำระเงิน
app.use("/api/payments", paymentRoutes);

// ตั้งโฟลเดอร์เก็บสลิป
const uploadDir = path.join(__dirname, "../uploads/slips");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// ตั้งค่า storage ของ multer แบบมี type
const storage: StorageEngine = multer.diskStorage({
  destination: (_req: Request, _file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    cb(null, uploadDir);
  },
  filename: (_req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ===============================
// 📤 Endpoint สำหรับอัปโหลดสลิป
// ===============================
app.post(
  "/api/upload-slip",
  upload.single("slip"),
  (req: Request, res: Response): void => {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const fileUrl = `/uploads/slips/${req.file.filename}`;
    res.json({ message: "Upload success", fileUrl });
  }
);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));