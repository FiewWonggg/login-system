// ไฟล์: src/pages/admin/UserForm.tsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { FaSave, FaArrowLeft, FaUserCog } from 'react-icons/fa';

// 💡 Mockup Type: ข้อมูลที่ต้องการแก้ไข
interface IEditUser {
    _id: string;
    name: string;
    email: string; // แสดงผลอย่างเดียว
    isAdmin: boolean;
}

// 💡 Mockup Service: จำลองการดึงข้อมูลผู้ใช้เฉพาะรายการ (สำหรับโหมดแก้ไข)
const fetchUserDetail = async (id: string): Promise<IEditUser> => {
    // ** ในความเป็นจริง: ใช้ axios.get(`/api/admin/users/${id}`) **
    await new Promise(resolve => setTimeout(resolve, 500));

    // ข้อมูลจำลองสำหรับผู้ใช้ที่กำลังแก้ไข
    if (id === 'u101') {
        return {
            _id: id,
            name: 'สุรศักดิ์ ทับทิม',
            email: 'surasak@user.com',
            isAdmin: false,
        };
    }
    // Admin user mock
    if (id === 'u100') {
        return {
            _id: id,
            name: 'แอดมินระบบหลัก',
            email: 'admin@example.com',
            isAdmin: true,
        };
    }

    throw new Error('User not found');
};


const UserForm: React.FC = () => {
    // ดึง ID จาก URL 
    const { id: userId } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // 💡 1. State สำหรับฟอร์ม
    const [name, setName] = useState('');
    const [email, setEmail] = useState(''); // ใช้แสดงผลเท่านั้น
    const [isAdmin, setIsAdmin] = useState(false);

    const [loading, setLoading] = useState(false); // สำหรับการ Submit
    const [loadingDetail, setLoadingDetail] = useState(true); // สำหรับการดึงข้อมูลเริ่มต้น
    const [error, setError] = useState<string | null>(null);

    // 💡 2. Effect: โหลดข้อมูลเมื่อมี userId
    useEffect(() => {
        if (userId) {
            const loadUser = async () => {
                try {
                    setLoadingDetail(true);
                    const user = await fetchUserDetail(userId);

                    // ตั้งค่า State
                    setName(user.name);
                    setEmail(user.email);
                    setIsAdmin(user.isAdmin);
                    setLoadingDetail(false);

                } catch (err) {
                    setError('ไม่พบข้อมูลผู้ใช้ หรือเกิดข้อผิดพลาดในการดึงข้อมูล');
                    setLoadingDetail(false);
                }
            };
            loadUser();
        } else {
            // ไม่น่าจะเกิดขึ้นใน Route นี้ แต่กำหนดค่าเริ่มต้นเพื่อความปลอดภัย
            setError('User ID ไม่ถูกต้อง');
            setLoadingDetail(false);
        }
    }, [userId]);


    // 💡 3. Handler: จัดการการส่งฟอร์ม (แก้ไข)
    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const userData = { name, isAdmin };

        try {
            // ** โหมดแก้ไข: ใช้ axios.put(`/api/admin/users/${userId}`, userData) **
            console.log(`[Mock Update] ผู้ใช้ ID ${userId}: `, userData);
            await new Promise(resolve => setTimeout(resolve, 800));
            alert(`แก้ไขข้อมูลผู้ใช้ ${userId} สำเร็จ!`);

            // นำทางกลับไปยังหน้ารายการผู้ใช้
            navigate('/admin/users');

        } catch (err) {
            setError('เกิดข้อผิดพลาดในการบันทึกข้อมูลผู้ใช้');
        } finally {
            setLoading(false);
        }
    };

    if (loadingDetail) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <AdminSidebar />
                <div className="flex-1 p-8 text-center text-xl text-green-600">กำลังโหลดข้อมูลผู้ใช้...</div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <AdminSidebar />

            <div className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        <FaUserCog className="inline-block mr-3 text-green-600" />
                        แก้ไขผู้ใช้: {name}
                    </h1>
                    <button
                        onClick={() => navigate('/admin/users')}
                        className="flex items-center bg-gray-300 text-gray-800 py-2 px-4 rounded-lg text-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
                    >
                        <FaArrowLeft className="mr-2" /> กลับไปหน้ารายการ
                    </button>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto border border-green-200">

                    {error && (
                        <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submitHandler}>
                        <div className="space-y-6">

                            {/* 1. Email (Read-only) */}
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">อีเมล (ID)</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                                    type="email"
                                    id="email"
                                    value={email}
                                    readOnly
                                />
                                <p className="text-xs text-gray-500 mt-1">อีเมลไม่สามารถแก้ไขได้จากหน้า Admin</p>
                            </div>

                            {/* 2. Name */}
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">ชื่อเต็ม</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 3. Admin Status */}
                            <div className="flex items-center pt-4 border-t border-gray-100">
                                <input
                                    type="checkbox"
                                    id="isAdmin"
                                    checked={isAdmin}
                                    onChange={(e) => setIsAdmin(e.target.checked)}
                                    className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                />
                                <label className="ml-3 text-lg font-bold text-gray-800" htmlFor="isAdmin">
                                    เป็นผู้ดูแลระบบ (Admin)
                                </label>
                            </div>

                        </div>

                        {/* ปุ่มบันทึก */}
                        <button
                            type="submit"
                            className="w-full mt-8 flex items-center justify-center bg-green-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-green-700 transition duration-300 disabled:bg-green-300"
                            disabled={loading}
                        >
                            {loading ? 'กำลังบันทึก...' : (
                                <>
                                    <FaSave className="mr-2" />
                                    บันทึกการแก้ไขผู้ใช้
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserForm;