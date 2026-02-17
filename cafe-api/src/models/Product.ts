import mongoose, { Schema, Document, Types } from "mongoose";

export interface IReview {
    user: Types.ObjectId;
    name: string;
    rating: number;
    comment: string;
}

export interface IProduct extends Document {
    _id: Types.ObjectId;
    name: string;
    brand: string;
    category: string;
    price: number;
    stock: number;
    image: string;
    description: string;
    rating: number;
    numReviews: number;
    reviews: IReview[];
}

const reviewSchema = new Schema<IReview>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        name: { type: String, required: true },
        rating: { type: Number, required: true },
        comment: { type: String, required: true },
    },
    { timestamps: true }
);

const productSchema = new Schema<IProduct>(
    {
        name: { type: String, required: true },
        brand: { type: String, required: true },
        category: { type: String, required: true },
        price: { type: Number, required: true },
        stock: { type: Number, required: true, default: 0 },
        image: { type: String, required: true },
        description: { type: String, required: true },
        rating: { type: Number, required: true, default: 0 },
        numReviews: { type: Number, required: true, default: 0 },
        reviews: [reviewSchema],
    },
    { timestamps: true }
);

const Product = mongoose.model<IProduct>("Product", productSchema);
export default Product;
