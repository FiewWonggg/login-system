import express from "express";
import { createOrder, getUserOrders } from "../controllers/orderController";
import { protect } from "../middleware/authMiddleware";
import { uploadSlip, payByCard } from "../controllers/paymentController";
import Order from "../models/Order";

const router = express.Router();

// 🛒 สร้างออเดอร์
router.post("/", protect, createOrder);

// 👤 ดึงคำสั่งซื้อของผู้ใช้
router.get("/", protect, getUserOrders);

// 💸 อัปโหลดสลิป (ธนาคาร / PromptPay)
router.post("/:id/upload-slip", protect, uploadSlip);

// 💳 จำลองจ่ายด้วยบัตร
router.post("/:id/pay-card", protect, payByCard);

// 👑 ดึงคำสั่งซื้อทั้งหมด (เฉพาะแอดมิน)
router.get("/admin", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🚚 อัปเดตสถานะการจัดส่ง
router.put("/:id/deliver", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isDelivered = true;
    order.deliveredAt = new Date();

    await order.save();
    res.json({ message: "✅ อัปเดตสถานะจัดส่งแล้ว", order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
