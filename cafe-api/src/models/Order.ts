import mongoose, { Schema, Document } from "mongoose";

// Interface สำหรับ Payment Result ทั้งหมด 3 แบบ (คงไว้ตามเดิม)
// -------------------------------------------------------------
export interface IGatewayPayment {
    id: string;
    status: string;
    update_time: string;
    email_address: string;
    slipImage?: string;
    transactionId?: string;
}

export interface ISlipPayment {
    status: string;
    slipImage: string;
    id?: string;
    update_time?: string;
    email_address?: string;
    transactionId?: string;
}

export interface ICardPayment {
    status: string;
    transactionId: string;
    slipImage?: string;
    id?: string;
    update_time?: string;
    email_address?: string;
}
// -------------------------------------------------------------

export interface IOrder extends Document {
    user: mongoose.Schema.Types.ObjectId;
    orderItems: {
        name: string;
        quantity: number; // ✅ ชื่อฟิลด์ถูกต้อง: quantity
        price: number;
        product: mongoose.Schema.Types.ObjectId;
    }[];
    shippingAddress: string;
    paymentMethod: string;

    // Union Type (รวมทั้ง 3 แบบ)
    paymentResult?: IGatewayPayment | ISlipPayment | ICardPayment;

    paymentSlip?: string;
    totalPrice: number;
    isPaid: boolean;
    paidAt?: Date;
    isDelivered: boolean;
    deliveredAt?: Date;

    // เพิ่มฟิลด์ Tracking Number (เพื่อรองรับ updateOrderStatus)
    trackingNumber?: string; // <-- 💡 เพิ่ม: ฟิลด์ที่ใช้ในการจัดส่ง

    // เพิ่ม paymentStatus
    paymentStatus: string;
}

const orderSchema = new Schema<IOrder>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        orderItems: [
            {
                name: { type: String, required: true },
                // ❌ แก้ไข: เปลี่ยน 'qty' ให้เป็น 'quantity' เพื่อให้ตรงกับ Interface
                quantity: { type: Number, required: true },
                price: { type: Number, required: true },
                product: {
                    type: Schema.Types.ObjectId,
                    ref: "Product",
                    required: true,
                },
            },
        ],
        shippingAddress: { type: String, required: true },
        paymentMethod: { type: String, required: true },

        // ใช้ Mixed เพื่อรองรับ Union Type
        paymentResult: { type: Schema.Types.Mixed },

        paymentSlip: { type: String },
        totalPrice: { type: Number, required: true },
        isPaid: { type: Boolean, default: false },
        paidAt: { type: Date },
        isDelivered: { type: Boolean, default: false },
        deliveredAt: { type: Date },

        // 💡 เพิ่ม: Tracking Number
        trackingNumber: { type: String }, // <-- เพิ่ม: ฟิลด์ที่ใช้ในการจัดส่ง

        // เพิ่ม Schema ของ paymentStatus
        paymentStatus: { type: String, default: "PENDING" },
    },
    { timestamps: true }
);

export default mongoose.model<IOrder>("Order", orderSchema);