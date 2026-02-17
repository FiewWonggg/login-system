import mongoose, { Document, Schema } from "mongoose";

export interface ICartItem {
    product: mongoose.Types.ObjectId;
    name: string;
    image: string;
    price: number;
    quantity: number;
}

export interface ICart extends Document {
    user: mongoose.Types.ObjectId;
    items: ICartItem[];
    totalPrice: number;
}

const cartSchema = new Schema<ICart>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        items: [
            {
                product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
                name: String,
                image: String,
                price: Number,
                quantity: Number,
            },
        ],
        totalPrice: { type: Number, required: true, default: 0 },
    },
    { timestamps: true }
);

export default mongoose.model<ICart>("Cart", cartSchema);
