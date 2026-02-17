import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute: React.FC = () => {
    const { state: authState } = useContext(AuthContext);
    const { userInfo } = authState;

    // 💡 1. ถ้าผู้ใช้ Login แล้ว และเป็น Admin: ให้แสดง Child Routes
    if (userInfo && userInfo.isAdmin) {
        // ใช้ Outlet เพื่อแสดง Child Routes ทั้งหมดที่อยู่ใน /admin
        return <Outlet />;
    } 
    
    // 💡 2. ถ้าไม่อยู่ในระบบ หรือไม่ใช่ Admin: นำทางไปหน้า Login หรือ หน้าหลัก
    // ในที่นี้เลือกนำทางไปหน้า Login เพื่อให้แน่ใจว่าได้ Login ก่อน
    return <Navigate to="/login" replace />; 
    
    // *ทางเลือก: หากต้องการป้องกันไม่ให้ผู้ใช้ทั่วไปเห็น ให้เปลี่ยนเป็น:
    // return <Navigate to="/" replace />;
};

export { AdminRoute };