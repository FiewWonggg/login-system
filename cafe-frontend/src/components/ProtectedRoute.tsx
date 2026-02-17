import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// กำหนด Props ให้รับ Component ที่ต้องการป้องกัน
interface ProtectedRouteProps {
    element?: React.ReactElement; // ใช้สำหรับ Route แบบเก่าที่ใส่ element={...}
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
    const { state: authState } = useContext(AuthContext);
    const { userInfo } = authState;

    // 💡 1. ถ้าผู้ใช้ Login แล้ว: ให้แสดง Component ที่ต้องการ
    if (userInfo) {
        // หากมีการส่ง element มา ให้แสดง element นั้น (รูปแบบ Route เก่า)
        if (element) {
            return element;
        }
        // หากไม่มี element แต่ใช้เป็น Layout Route (Route path="/protected" element={<ProtectedRoute />})
        // ให้แสดง Outlet เพื่อ render child routes
        return <Outlet />;
    } 
    
    // 💡 2. ถ้าผู้ใช้ยังไม่ได้ Login: นำทางไปหน้า Login
    // state={{ from: location }} จะช่วยให้เรา Redirect กลับไปหน้าเดิมหลัง Login สำเร็จ
    return <Navigate to="/login" replace />;
};

export { ProtectedRoute };