import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers } from 'react-icons/fa';

const AdminSidebar: React.FC = () => {
    
    // กำหนด Style สำหรับ Link ที่ใช้งานอยู่ (Active Link)
    const activeStyle = "flex items-center p-3 text-white bg-green-700 rounded-lg shadow-md";
    // กำหนด Style สำหรับ Link ปกติ
    const defaultStyle = "flex items-center p-3 text-gray-700 hover:bg-green-100 hover:text-green-700 rounded-lg transition duration-200";

    return (
        <div className="w-full lg:w-64 bg-white p-6 shadow-xl h-full sticky top-0 border-r border-gray-200">
            <h1 className="text-2xl font-extrabold mb-8 text-green-800 border-b pb-2">
                แผงควบคุมแอดมิน
            </h1>
            
            <nav className="space-y-3">
                
                {/* 1. Dashboard */}
                <NavLink 
                    to="/admin/dashboard" 
                    className={({ isActive }) => isActive ? activeStyle : defaultStyle}
                >
                    <FaTachometerAlt className="w-5 h-5 mr-3" />
                    <span className="font-semibold">ภาพรวม (Dashboard)</span>
                </NavLink>

                {/* 2. Products */}
                <NavLink 
                    to="/admin/products" 
                    className={({ isActive }) => isActive ? activeStyle : defaultStyle}
                >
                    <FaBoxOpen className="w-5 h-5 mr-3" />
                    <span className="font-semibold">จัดการสินค้า</span>
                </NavLink>

                {/* 3. Orders */}
                <NavLink 
                    to="/admin/orders" 
                    className={({ isActive }) => isActive ? activeStyle : defaultStyle}
                >
                    <FaShoppingCart className="w-5 h-5 mr-3" />
                    <span className="font-semibold">จัดการคำสั่งซื้อ</span>
                </NavLink>
                
                {/* 4. Users */}
                <NavLink 
                    to="/admin/users" 
                    className={({ isActive }) => isActive ? activeStyle : defaultStyle}
                >
                    <FaUsers className="w-5 h-5 mr-3" />
                    <span className="font-semibold">จัดการผู้ใช้</span>
                </NavLink>
                
            </nav>
            
            {/* 💡 สามารถเพิ่มปุ่ม Logout หรือ Link กลับหน้า Home ได้ที่นี่ */}
        </div>
    );
};

export default AdminSidebar;