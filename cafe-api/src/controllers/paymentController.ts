import { Request, Response } from "express";
import Order from "../models/Order";

// ✅ ชำระเงินผ่านธนาคาร / promptpay (อัปโหลดสลิป)
export const uploadSlip = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.paymentResult = {
      status: "PENDING",
      slipImage: req.body.slipImage,
    };
    await order.save();

    res.json({ message: "Slip uploaded successfully", order });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ จำลองการจ่ายผ่านบัตร (Stripe Mock)
export const payByCard = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isPaid = true;
    order.paidAt = new Date();
    order.paymentResult = {
      status: "PAID",
      transactionId: "FAKE-" + Math.random().toString(36).substring(7),
    };
    await order.save();

    res.json({ message: "Payment successful", order });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
