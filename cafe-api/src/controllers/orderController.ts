// ไฟล์: controllers/orderController.ts (ฉบับแก้ไข)

import { Request, Response } from "express";
import Order from "../models/Order";
import Cart from "../models/Cart";
import Product from "../models/Product"; // <-- เพิ่ม Product Model
import { IOrder } from "../models/Order";

export const createOrder = async (req: Request, res: Response) => {
    const user = (req as any).user;

    // ครอบด้วย try...catch เพื่อจัดการ Error จากการหักสต็อกและการสร้าง Order
    try {
        const cart = await Cart.findOne({ user: user._id });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "ไม่มีสินค้าในตะกร้า" });
        }
        
        // 1. ตรวจสอบสต็อกและเตรียมการหักสต็อก
        const productsToUpdate = [];
        
        for (const item of cart.items) {
            // ดึงข้อมูลสินค้าจาก Product Model
            const product = await Product.findById(item.product);

            // ตรวจสอบ: หากไม่พบสินค้า
            if (!product) {
                throw new Error(`ไม่พบสินค้า ID: ${item.product}`);
            }

            // ตรวจสอบ: สต็อกเพียงพอหรือไม่ (Product Model ใช้ฟิลด์ 'stock')
            if (product.stock < item.quantity) {
                throw new Error(`สินค้า '${product.name}' มีในสต็อกไม่พอ (เหลือ ${product.stock} ชิ้น)`);
            }
            
            // เตรียมรายการสำหรับ Bulk Update
            productsToUpdate.push({
                productId: item.product,
                qtyToDecrease: item.quantity
            });
        }

        // 2. ถ้าสต็อกพอทั้งหมด: หักสต็อกสินค้าจริงในฐานข้อมูล
        const bulkOps = productsToUpdate.map(p => ({
            updateOne: {
                filter: { _id: p.productId },
                // ใช้ $inc เพื่อลดสต็อก (-qty)
                update: { $inc: { stock: -p.qtyToDecrease } } 
            }
        }));
        await Product.bulkWrite(bulkOps);


        // 3. สร้างคำสั่งซื้อ
        const order = new Order({
            user: user._id,
            // แก้ไขจาก 'items' เป็น 'orderItems' เพื่อให้ตรงกับ Order Model
            orderItems: cart.items, 
            totalPrice: cart.totalPrice,
            paymentStatus: 'PENDING' // กำหนดสถานะเริ่มต้น
        });

        await order.save();

        // 4. ล้างตะกร้า
        cart.items = [];
        cart.totalPrice = 0;
        await cart.save();

        res.status(201).json({ message: "สร้างคำสั่งซื้อสำเร็จและหักสต็อกแล้ว", order });

    } catch (error: any) {
        console.error("❌ Order creation failed:", error.message);
        
        // ส่งข้อความ Error ที่เฉพาะเจาะจงกลับไปให้ Client
        res.status(400).json({ 
            message: error.message.includes('สต็อกไม่พอ') || error.message.includes('ไม่พบสินค้า')
                ? error.message 
                : "เกิดข้อผิดพลาดในการสร้างคำสั่งซื้อ" 
        });
    }
    // ลบโค้ด try/catch ด้านล่างที่ซ้ำซ้อนออกไปแล้ว
};

// -----------------------------------------------------------------

// ✅ ดึงคำสั่งซื้อของผู้ใช้
export const getUserOrders = async (req: Request, res: Response) => {
    const user = (req as any).user;
    const orders = await Order.find({ user: user._id });
    res.json(orders);
};

// ✅ ชำระเงินคำสั่งซื้อ
export const payOrder = async (req: Request, res: Response) => {
    try {
        const order = (await Order.findById(req.params.id)) as IOrder | null;
        if (!order) return res.status(404).json({ message: "ไม่พบคำสั่งซื้อ" });

        order.isPaid = true;
        order.paidAt = new Date();
        order.paymentResult = {
            id: req.body.id || "manual",
            status: req.body.status || "completed",
            update_time: new Date().toISOString(),
            email_address: req.body.email || "customer@example.com",
        };


        await order.save();
        res.json({ message: "ชำระเงินสำเร็จ", order });
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการชำระเงิน" });
    }
};

// ✅ สร้างการชำระเงิน (จำลอง)
export const createPayment = async (req: Request, res: Response) => {
    try {
        const { orderId, method } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: "ไม่พบคำสั่งซื้อ" });

        // จำลองลิงก์ชำระเงิน
        let paymentUrl = "";

        if (method === "promptpay") {
            paymentUrl = `https://payment.example.com/promptpay/${orderId}`;
        } else if (method === "credit") {
            paymentUrl = `https://payment.example.com/credit/${orderId}`;
        } else if (method === "bank") {
            paymentUrl = `https://payment.example.com/bank/${orderId}`;
        }

        res.json({
            message: "สร้างลิงก์ชำระเงินสำเร็จ",
            paymentUrl,
            method,
        });
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการสร้างการชำระเงิน" });
    }
};

// ✅ ดึงคำสั่งซื้อรายตัว
export const getOrderById = async (req: Request, res: Response) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// ✅ ดึงคำสั่งซื้อทั้งหมด
export const getOrders = async (_req: Request, res: Response) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// ✅ อัปเดตสถานะคำสั่งซื้อ (รวมถึงการบันทึก Tracking Number)
export const updateOrderStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { 
            paymentStatus,      // สถานะใหม่: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED
            trackingNumber,     // เลขพัสดุ (ส่งมาเมื่อสถานะเป็น SHIPPED)
        } = req.body;

        const order = await Order.findById(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // เก็บสถานะปัจจุบันก่อนเปลี่ยน เพื่อใช้ในการคืนสต็อก
        const oldStatus = order.paymentStatus;
        
        // -----------------------------------------------------------------
        // 1. Logic การคืนสต็อกสินค้า (ที่เราทำไปก่อนหน้านี้)
        // -----------------------------------------------------------------
        const isNowCancelled = paymentStatus === 'CANCELLED'; 
        const wasNotCancelledBefore = oldStatus !== 'CANCELLED';

        if (isNowCancelled && wasNotCancelledBefore) {
            
            const bulkOps = order.orderItems.map(item => ({
                updateOne: {
                    filter: { _id: item.product },
                    // ใช้ item.quantity ที่เราแก้ไขแล้ว
                    update: { $inc: { stock: item.quantity } } 
                }
            }));
            
            await Product.bulkWrite(bulkOps);
        }
        // -----------------------------------------------------------------
        
        // -----------------------------------------------------------------
        // 2. Logic การจัดการสถานะและการจัดส่งใหม่
        // -----------------------------------------------------------------
        
        // อัปเดตสถานะหลัก
        order.paymentStatus = paymentStatus;

        // ถ้าสถานะเป็น 'SHIPPED': บันทึกเลขพัสดุ และตั้งค่า isDelivered เป็น false
        if (paymentStatus === 'SHIPPED') {
            if (trackingNumber) {
                // สมมติว่าใน Order Model คุณมีฟิลด์ trackingNumber: string
                // ถ้ายังไม่มีต้องเพิ่มใน Order Model ด้วยนะครับ!
                (order as any).trackingNumber = trackingNumber; 
            }
            order.isDelivered = false;
            order.deliveredAt = undefined; // เคลียร์วันที่ส่งมอบ
        } 
        
        // ถ้าสถานะเป็น 'DELIVERED': ตั้งค่าว่าจัดส่งแล้วและบันทึกเวลา
        else if (paymentStatus === 'DELIVERED') {
            order.isDelivered = true;
            order.deliveredAt = new Date();
        } 
        
        // ถ้าเป็นสถานะอื่น ๆ (เช่น PROCESSING)
        else {
            order.isDelivered = false;
            order.deliveredAt = undefined;
        }

        await order.save();

        res.json({ message: "อัปเดตสถานะและข้อมูลการจัดส่งเรียบร้อย", order });
    } catch (error) {
        console.error("❌ updateOrderStatus error:", error);
        res.status(500).json({ message: "Server Error: ไม่สามารถอัปเดตสถานะการจัดส่งได้" });
    }
};