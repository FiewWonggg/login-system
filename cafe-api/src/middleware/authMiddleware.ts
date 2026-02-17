import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/User";

// 1. กำหนด Type สำหรับ Request ที่มีการแนบ User
// การทำเช่นนี้ช่วยให้ TypeScript รู้จัก req.user และรู้ว่ามันคือ IUser
export interface AuthenticatedRequest extends Request {
    user?: IUser; // แนบ User Document เต็มๆ เข้าไป
}

interface JwtPayload {
    id: string; // ID ของ User ที่ถูกเก็บไว้ใน Token
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];
            
            // 💡 โค้ดเดิม: const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
            // ตรวจสอบ JWT_SECRET!
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as JwtPayload;

            // ใช้ as AuthenticatedRequest เพื่อบอก TypeScript ว่า req ถูกขยายแล้ว
            const authReq = req as AuthenticatedRequest; 

            const user = await User.findById(decoded.id).select("-password") as IUser | null;

            if (!user) {
                return res.status(401).json({ message: "User not found" });
            }

            // 2. แนบข้อมูล User ที่ดึงมาจาก DB เข้าไปใน Request Object
            authReq.user = user; 
            
            next();
        } catch (error) {
            console.error("JWT Verification Error:", error);
            res.status(401).json({ message: "Token ไม่ถูกต้องหรือหมดอายุ" });
        }
    } else {
        res.status(401).json({ message: "ไม่พบ Token" });
    }
};