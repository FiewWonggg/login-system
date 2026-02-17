import express from 'express';
// ... import ฟังก์ชัน Login/Register/getProfile

import { 
    getUsers, 
    deleteUser, 
    getUserById, 
    updateUser 
} from '../controllers/userController'; // นำเข้าฟังก์ชัน Admin

import { protect } from '../middleware/authMiddleware'; 
import { admin } from '../middleware/adminMiddleware'; 

const router = express.Router();

// -----------------------------------------------------------------
// ✅ Admin Routes สำหรับการจัดการผู้ใช้
// -----------------------------------------------------------------

// GET /api/users - ดึงผู้ใช้ทั้งหมด (Admin Only)
// ต้องอยู่ก่อน /api/users/:id เพื่อป้องกันการชนกันในอนาคต
router.route('/').get(protect, admin, getUsers);

// Routes สำหรับจัดการผู้ใช้รายคน (Admin Only)
router
    .route('/:id')
    .get(protect, admin, getUserById)  // GET /api/users/:id
    .put(protect, admin, updateUser)   // PUT /api/users/:id
    .delete(protect, admin, deleteUser); // DELETE /api/users/:id

export default router;