import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaUserEdit, FaListAlt, FaTimesCircle, FaCheckCircle } from 'react-icons/fa';

// 💡 Mockup Types สำหรับ Order History
interface IOrderHistory {
    _id: string;
    createdAt: string;
    totalPrice: number;
    isPaid: boolean;
    isDelivered: boolean;
}

// 💡 Mockup API Service: ดึงประวัติคำสั่งซื้อของผู้ใช้
// ลบ userId ออกจาก parameters เพราะเราไม่ได้ใช้ใน Mock
const fetchOrderHistory = async (): Promise<IOrderHistory[]> => {
    // ** ในความเป็นจริง: ใช้ axios.get(`/api/orders/myorders`) **
    await new Promise(resolve => setTimeout(resolve, 800)); 

    // ข้อมูลจำลอง
    return [
        { _id: '12345', createdAt: '2025-10-25T10:00:00Z', totalPrice: 1330.50, isPaid: true, isDelivered: true },
        { _id: '12346', createdAt: '2025-10-28T12:30:00Z', totalPrice: 550.00, isPaid: false, isDelivered: false },
        { _id: '12347', createdAt: '2025-10-29T15:00:00Z', totalPrice: 2500.00, isPaid: true, isDelivered: false },
    ];
};

const ProfilePage: React.FC = () => {
    const { state: authState, dispatch } = useContext(AuthContext);
    const navigate = useNavigate();

    // 💡 States สำหรับฟอร์มแก้ไข
    const [name, setName] = useState(authState.userInfo?.name || '');
    const [email, setEmail] = useState(authState.userInfo?.email || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loadingUpdate, setLoadingUpdate] = useState(false);

    // 💡 States สำหรับประวัติคำสั่งซื้อ
    const [orders, setOrders] = useState<IOrderHistory[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [errorOrders, setErrorOrders] = useState<string | null>(null);

    // 💡 Effect: Redirect หากไม่อยู่ในระบบ
    useEffect(() => {
        if (!authState.userInfo) {
            navigate('/login');
        } else {
            // ดึงประวัติคำสั่งซื้อเมื่อ Component Mount
            const getOrders = async () => {
                try {
                    setLoadingOrders(true);
                    // ไม่ต้องส่ง userId เข้าไปใน Mock Service
                    const data = await fetchOrderHistory(); 
                    setOrders(data);
                    setLoadingOrders(false);
                } catch (err: any) {
                    setErrorOrders('ไม่สามารถดึงประวัติคำสั่งซื้อได้');
                    setLoadingOrders(false);
                }
            };
            getOrders();
        }
    }, [authState.userInfo, navigate]);


    // 💡 Handler: อัปเดตข้อมูลส่วนตัว
    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(null);
        setError(null);

        if (password !== confirmPassword) {
            setError('รหัสผ่านไม่ตรงกัน');
            return;
        }

        setLoadingUpdate(true);

        try {
            // ** (จำลองการอัปเดต - เมื่อใช้ Backend จริง ให้เปลี่ยนไปใช้ axios.put) **
            const mockUpdateData = {
                _id: authState.userInfo?._id,
                name,
                email,
                token: authState.userInfo?.token,
                isAdmin: authState.userInfo?.isAdmin,
            };
            
            // Dispatch เพื่ออัปเดต Context/Local Storage ด้วยข้อมูลใหม่
            dispatch({ 
                type: 'USER_LOGIN',
                payload: mockUpdateData as any
            });

            setMessage('อัปเดตโปรไฟล์สำเร็จ!');
            setPassword('');
            setConfirmPassword('');

        } catch (err: any) {
            const errorMessage = err.response && err.response.data.message 
                               ? err.response.data.message 
                               : 'เกิดข้อผิดพลาดในการอัปเดตโปรไฟล์';
            setError(errorMessage);
        } finally {
            setLoadingUpdate(false);
        }
    };


    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-green-800">
                โปรไฟล์ผู้ใช้งาน
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* --------------------------------------------------- */}
                {/* 📝 คอลัมน์ซ้าย: ฟอร์มแก้ไขข้อมูลส่วนตัว (1/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-2xl border border-green-300 sticky top-4">
                        <h2 className="text-2xl font-bold mb-4 text-green-700 flex items-center">
                            <FaUserEdit className="mr-2" /> แก้ไขข้อมูลส่วนตัว
                        </h2>

                        {message && (
                            <div className="p-3 mb-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-200">
                                {message}
                            </div>
                        )}
                        {error && (
                            <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                                {error}
                            </div>
                        )}
                        
                        {loadingUpdate && <div className="text-center text-green-600 mb-4">กำลังอัปเดต...</div>}

                        <form onSubmit={submitHandler}>
                            {/* 1. Name */}
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">ชื่อ</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 2. Email */}
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">อีเมล</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 3. Password */}
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">รหัสผ่านใหม่</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="password"
                                    id="password"
                                    placeholder="กรอกเมื่อต้องการเปลี่ยนรหัสผ่าน"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            {/* 4. Confirm Password */}
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">ยืนยันรหัสผ่านใหม่</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="password"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>

                            {/* ปุ่มอัปเดต */}
                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-green-700 transition duration-300 disabled:bg-green-300"
                                disabled={loadingUpdate}
                            >
                                อัปเดตโปรไฟล์
                            </button>
                        </form>
                    </div>
                </div>

                {/* --------------------------------------------------- */}
                {/* 📅 คอลัมน์ขวา: ประวัติคำสั่งซื้อ (2/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-2">
                    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700 flex items-center">
                            <FaListAlt className="mr-2" /> ประวัติคำสั่งซื้อ
                        </h2>
                        
                        {loadingOrders ? (
                            <div className="text-center text-lg text-green-600 py-10">กำลังโหลดประวัติ...</div>
                        ) : errorOrders ? (
                            <div className="text-center text-lg text-red-600 py-10">Error: {errorOrders}</div>
                        ) : orders.length === 0 ? (
                            <div className="text-center text-lg text-gray-500 py-10">คุณยังไม่มีคำสั่งซื้อ</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">วันที่</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">ยอดรวม</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ชำระแล้ว</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">จัดส่งแล้ว</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">รายละเอียด</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="hover:bg-green-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order._id}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(order.createdAt).toLocaleDateString('th-TH')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-green-700">
                                                    ฿{order.totalPrice.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                                    {order.isPaid ? (
                                                        <FaCheckCircle className="text-green-500 mx-auto" />
                                                    ) : (
                                                        <FaTimesCircle className="text-red-500 mx-auto" />
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                                    {order.isDelivered ? (
                                                        <FaCheckCircle className="text-green-500 mx-auto" />
                                                    ) : (
                                                        <FaTimesCircle className="text-red-500 mx-auto" />
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                                    <Link 
                                                        to={`/order/${order._id}`} 
                                                        className="text-blue-600 hover:text-blue-800"
                                                    >
                                                        ดู
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;