import { Request, Response } from "express";
import Cart from "../models/Cart";
import Product from "../models/Product";

export const addToCart = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });

        let cart = await Cart.findOne({ user: user._id });

        if (!cart) {
            cart = new Cart({ user: user._id, items: [], totalPrice: 0 });
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity,
            });
        }

        cart.totalPrice = cart.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการเพิ่มลงตะกร้า" });
    }
};

export const getCart = async (req: Request, res: Response) => {
    const user = (req as any).user;
    const cart = await Cart.findOne({ user: user._id });
    if (!cart) return res.status(404).json({ message: "ตะกร้าว่างเปล่า" });
    res.json(cart);
};

export const removeFromCart = async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: user._id });
    if (!cart) return res.status(404).json({ message: "ไม่พบตะกร้า" });

    cart.items = cart.items.filter(
        (item) => item.product.toString() !== productId
    );

    cart.totalPrice = cart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    await cart.save();
    res.json(cart);
};
