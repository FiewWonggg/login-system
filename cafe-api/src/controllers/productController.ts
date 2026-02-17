import { Request, Response } from "express";
import Product, { IProduct } from "../models/Product";

// ✅ สร้างสินค้าใหม่
export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, brand, category, price, stock, image, description } = req.body;

        const product = await Product.create({
            name,
            brand,
            category,
            price,
            stock,
            image,
            description,
        }) as IProduct;

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการเพิ่มสินค้า" });
    }
};

// ✅ ดึงสินค้าทั้งหมด
export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "ไม่สามารถดึงข้อมูลสินค้าได้" });
    }
};

// ✅ ดึงสินค้าตาม id
export const getProductById = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการดึงสินค้า" });
    }
};

// ✅ อัปเดตสินค้า
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการอัปเดตสินค้า" });
    }
};

// ✅ ลบสินค้า
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });
        res.json({ message: "ลบสินค้าเรียบร้อยแล้ว" });
    } catch (error) {
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการลบสินค้า" });
    }
};

// ✅ เพิ่มรีวิวให้สินค้า
export const addProductReview = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "ไม่พบสินค้า" });

    const { rating, comment } = req.body;
    const user = (req as any).user; // มาจาก protect middleware

    // ตรวจสอบว่าผู้ใช้เคยรีวิวแล้วหรือยัง
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ message: "คุณเคยรีวิวสินค้านี้แล้ว" });
    }

    // เพิ่มรีวิวใหม่
    const review = {
      user: user._id,
      name: user.name,
      rating: Number(rating),
      comment,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;

    // คำนวณคะแนนเฉลี่ยใหม่
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ message: "เพิ่มรีวิวสำเร็จ" });
  } catch (error) {
    res.status(500).json({ message: "เกิดข้อผิดพลาดในการเพิ่มรีวิว" });
  }
};

// ✅ ค้นหาสินค้าตามชื่อ, หมวดหมู่ หรือแบรนด์
export const searchProducts = async (req: Request, res: Response) => {
  try {
    const { keyword, category, sort } = req.query;

    const filter: any = {};

    if (keyword) {
      filter.name = { $regex: keyword, $options: "i" }; // ค้นหาไม่สนตัวพิมพ์
    }
    if (category) {
      filter.category = category;
    }

    let products = Product.find(filter);

    // การจัดเรียง
    if (sort === "price_asc") {
      products = products.sort({ price: 1 });
    } else if (sort === "price_desc") {
      products = products.sort({ price: -1 });
    } else if (sort === "rating") {
      products = products.sort({ rating: -1 });
    }

    const result = await products;
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "เกิดข้อผิดพลาดในการค้นหาสินค้า" });
  }
};

// ✅ Dashboard แอดมิน
export const getAdminDashboard = async (req: Request, res: Response) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalReviews = await Product.aggregate([
      { $unwind: "$reviews" },
      { $count: "count" },
    ]);
    const topRated = await Product.find().sort({ rating: -1 }).limit(5);

    res.json({
      totalProducts,
      totalReviews: totalReviews[0]?.count || 0,
      topRated,
    });
  } catch (error) {
    res.status(500).json({ message: "ไม่สามารถดึงข้อมูลแดชบอร์ดได้" });
  }
};
