import { Request, Response } from 'express';
import User, { IUser } from '../models/User';

// -----------------------------------------------------------------
// ✅ 1. ดึงผู้ใช้ทั้งหมด (Admin Only)
// GET /api/users 
export const getUsers = async (req: Request, res: Response) => {
    try {
        // ดึงผู้ใช้ทั้งหมด ยกเว้นฟิลด์ 'password' 
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        console.error("❌ Error fetching users:", error);
        res.status(500).json({ message: "ไม่สามารถดึงข้อมูลผู้ใช้ได้" });
    }
};

// -----------------------------------------------------------------
// ✅ 2. ดึงข้อมูลผู้ใช้รายคน (Admin Only)
// GET /api/users/:id
export const getUserById = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: "ไม่พบผู้ใช้" });
        }
    } catch (error) {
        console.error("❌ Error fetching user by ID:", error);
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้" });
    }
};

// -----------------------------------------------------------------
// ✅ 3. อัปเดตข้อมูลผู้ใช้ (Admin Only)
// PUT /api/users/:id - ใช้สำหรับ Admin แก้ไขผู้ใช้คนอื่น
export const updateUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id) as IUser | null;

        if (!user) {
            return res.status(404).json({ message: "ไม่พบผู้ใช้" });
        }

        // อัปเดต Name และ Email
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        // การเปลี่ยนสถานะ Admin: ต้องตรวจสอบว่ามีการส่งค่ามา (ใช้ !== undefined)
        if (req.body.isAdmin !== undefined) {
            user.isAdmin = req.body.isAdmin;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
        });

    } catch (error) {
        console.error("❌ Error updating user:", error);
        res.status(500).json({ message: "ไม่สามารถอัปเดตข้อมูลผู้ใช้ได้" });
    }
};

// -----------------------------------------------------------------
// ✅ 4. ลบผู้ใช้ (Admin Only)
// DELETE /api/users/:id
export const deleteUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "ไม่พบผู้ใช้" });
        }

        // ป้องกัน Admin ลบตัวเอง
        const loggedInUser = (req as any).user;
        if (loggedInUser._id.toString() === user._id.toString()) {
            return res.status(400).json({ message: "ไม่สามารถลบบัญชีของตัวเองได้" });
        }

        await user.deleteOne();
        res.json({ message: "ลบผู้ใช้สำเร็จ" });

    } catch (error) {
        console.error("❌ Error deleting user:", error);
        res.status(500).json({ message: "ไม่สามารถลบผู้ใช้ได้" });
    }
};
// -----------------------------------------------------------------

// 💡 หมายเหตุ: หากคุณมีฟังก์ชันสำหรับ User Profile ที่ต้องใช้ในอนาคต เช่น:
// export const getUserProfile = async (req: Request, res: Response) => { ... };
// export const updateUserProfile = async (req: Request, res: Response) => { ... };
// ก็ควรจะอยู่ในไฟล์นี้ด้วยครับ