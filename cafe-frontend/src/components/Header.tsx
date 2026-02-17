import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header: React.FC = () => {
    const { state, dispatch } = useContext(AuthContext);
    const navigate = useNavigate();
    const { userInfo } = state;

    const logoutHandler = () => {
        dispatch({ type: 'USER_LOGOUT' });
        navigate('/login');
    };

    return (
        // 💡 bg-green-700
        <header className="bg-green-700 p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">

                {/* 🛒 โลโก้/ชื่อร้าน */}
                <Link to="/" className="text-white text-2xl font-bold hover:text-green-300 transition duration-300">
                    E-Commerce Shop 🛍️
                </Link>

                {/* 🔗 เมนูหลัก */}
                <nav className="flex items-center space-x-6">
                    <Link to="/cart" className="text-gray-200 hover:text-white transition duration-300">
                        ตะกร้าสินค้า 🛒
                    </Link>

                    {userInfo ? (
                        <div className="flex items-center space-x-4">

                            {/* 💡 ลิงก์ Admin Dashboard - ใช้สีเหลือง/ทองเพื่อเน้น */}
                            {userInfo.isAdmin && (
                                <Link to="/admin/dashboard" className="text-yellow-300 font-semibold hover:text-yellow-200 transition duration-300">
                                    แดชบอร์ด Admin 🧑‍💼
                                </Link>
                            )}

                            {/* 🙋 ชื่อผู้ใช้ */}
                            <Link to="/profile" className="text-white font-medium hover:text-gray-100 transition duration-300">
                                สวัสดี, {userInfo.name.split(' ')[0]}
                            </Link>

                            {/* 🚪 ปุ่ม Logout */}
                            {/* 💡 bg-red-600 ยังคงใช้สีแดงสำหรับการออกจากระบบ/อันตราย */}
                            <button
                                onClick={logoutHandler}
                                className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition duration-300"
                            >
                                ออกจากระบบ
                            </button>
                        </div>
                    ) : (
                        // ถ้ายังไม่ได้ Login
                        // 💡 bg-green-600
                        <Link to="/login" className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-500 transition duration-300">
                            เข้าสู่ระบบ
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;