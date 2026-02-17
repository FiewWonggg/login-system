import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/User";

// ฟังก์ชันสร้าง JWT Token
const generateToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
};

// -------------------------------
// ✅ สมัครสมาชิก
// -------------------------------
export const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        // ตรวจสอบว่ามีอีเมลนี้อยู่แล้วหรือไม่
        const userExists = (await User.findOne({ email })) as IUser | null;
        if (userExists) {
            return res.status(400).json({ message: "อีเมลนี้ถูกใช้แล้ว" });
        }

        // เข้ารหัสรหัสผ่าน
        const hashedPassword = await bcrypt.hash(password, 10);

        // สร้างผู้ใช้ใหม่
        const user = (await User.create({
            name,
            email,
            password: hashedPassword,
        })) as IUser;

        // ส่งข้อมูลกลับ
        return res.status(201).json({
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
            token: generateToken(user._id.toString()),
        });
    } catch (error) {
        console.error("Register error:", error);
        return res.status(500).json({ message: "เกิดข้อผิดพลาดในการสมัครสมาชิก" });
    }
};

// -------------------------------
// ✅ เข้าสู่ระบบ
// -------------------------------
export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // หาผู้ใช้จาก email
        const user = (await User.findOne({ email })) as IUser | null;
        if (!user) {
            return res.status(400).json({ message: "ไม่พบบัญชีผู้ใช้" });
        }

        // ตรวจสอบรหัสผ่าน
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "รหัสผ่านไม่ถูกต้อง" });
        }

        // ส่งข้อมูลกลับ
        return res.json({
            _id: user._id.toString(),
            name: user.name,
            email: user.email,
            token: generateToken(user._id.toString()),
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ" });
    }
};
