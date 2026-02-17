import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { FaEye, FaCheckCircle, FaTruck } from 'react-icons/fa';

// 💡 Mockup Type: ใช้สำหรับแสดงรายการคำสั่งซื้อ
interface IOrder {
    _id: string;
    user: {
        _id: string;
        name: string;
    };
    createdAt: string;
    totalPrice: number;
    isPaid: boolean;
    isDelivered: boolean;
    deliveredAt?: string;
}

// 💡 Mockup Service: จำลองการดึงข้อมูลคำสั่งซื้อทั้งหมด
const fetchAllOrders = async (): Promise<IOrder[]> => {
    // ** ในความเป็นจริง: ใช้ axios.get('/api/admin/orders') **
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
        {
            _id: 'ord901',
            user: { _id: 'u101', name: 'สุรศักดิ์' },
            createdAt: '2025-10-29T10:00:00Z',
            totalPrice: 1330.50,
            isPaid: true,
            isDelivered: true,
            deliveredAt: '2025-10-30T10:00:00Z'
        },
        {
            _id: 'ord902',
            user: { _id: 'u102', name: 'ชลิดา' },
            createdAt: '2025-10-30T12:30:00Z',
            totalPrice: 550.00,
            isPaid: true,
            isDelivered: false
        },
        {
            _id: 'ord903',
            user: { _id: 'u103', name: 'ไพโรจน์' },
            createdAt: '2025-10-30T15:00:00Z',
            totalPrice: 2500.00,
            isPaid: false,
            isDelivered: false
        },
    ];
};

const OrdersPage: React.FC = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<IOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [processingId, setProcessingId] = useState<string | null>(null);

    // 💡 1. ดึงรายการคำสั่งซื้อ
    const loadOrders = async () => {
        try {
            setLoading(true);
            const data = await fetchAllOrders();
            setOrders(data);
            setLoading(false);
        } catch (err) {
            setError('ไม่สามารถดึงรายการคำสั่งซื้อได้');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    // 💡 2. Handler: อัปเดตสถานะการจัดส่ง
    const markAsDeliveredHandler = async (id: string) => {
        if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการทำเครื่องหมายคำสั่งซื้อ ID: ${id} ว่าจัดส่งแล้ว?`)) {
            try {
                setProcessingId(id);

                // ** ในความเป็นจริง: ใช้ axios.put(`/api/admin/orders/${id}/deliver`) **
                await new Promise(resolve => setTimeout(resolve, 800));

                // อัปเดตสถานะใน State
                setOrders(currentOrders =>
                    currentOrders.map(order =>
                        order._id === id ? { ...order, isDelivered: true, deliveredAt: new Date().toISOString() } : order
                    )
                );
                setProcessingId(null);
                alert(`คำสั่งซื้อ ID: ${id} ได้รับการทำเครื่องหมายว่าจัดส่งแล้ว`);

            } catch (err) {
                alert('เกิดข้อผิดพลาดในการอัปเดตสถานะการจัดส่ง');
                setProcessingId(null);
            }
        }
    };


    const renderContent = () => {
        if (loading) {
            return <div className="text-center p-10 text-xl text-green-600">กำลังโหลดรายการคำสั่งซื้อ...</div>;
        }

        if (error) {
            return <div className="text-center p-10 text-xl text-red-600">Error: {error}</div>;
        }

        if (orders.length === 0) {
            return <div className="text-center p-10 text-xl text-gray-500">ไม่มีคำสั่งซื้อในระบบ</div>;
        }

        return (
            <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ผู้ใช้</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">วันที่</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">ยอดรวม (฿)</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ชำระแล้ว</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">จัดส่งแล้ว</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">การดำเนินการ</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr key={order._id} className="hover:bg-green-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order._id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{order.user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(order.createdAt).toLocaleDateString('th-TH')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-700 font-bold">
                                    {order.totalPrice.toFixed(2)}
                                </td>

                                {/* สถานะชำระเงิน */}
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    {order.isPaid ? (
                                        <FaCheckCircle className="text-green-500 mx-auto" title="ชำระแล้ว" />
                                    ) : (
                                        <span className="text-red-500 font-medium">รอชำระ</span>
                                    )}
                                </td>

                                {/* สถานะการจัดส่ง */}
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    {order.isDelivered ? (
                                        <FaTruck className="text-blue-500 mx-auto" title={`จัดส่งเมื่อ ${new Date(order.deliveredAt!).toLocaleDateString('th-TH')}`} />
                                    ) : (
                                        <span className="text-yellow-600 font-medium">ยังไม่จัดส่ง</span>
                                    )}
                                </td>

                                {/* การดำเนินการ */}
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                    {/* 1. ปุ่มดูรายละเอียด (ใช้ Link ไปหน้า OrderPage เดิม) */}
                                    <button
                                        onClick={() => navigate(`/order/${order._id}`)}
                                        className="text-blue-600 hover:text-blue-900 p-1.5 rounded-full hover:bg-blue-50 transition duration-150"
                                        title="ดูรายละเอียด"
                                    >
                                        <FaEye />
                                    </button>

                                    {/* 2. ปุ่มทำเครื่องหมายว่าจัดส่งแล้ว */}
                                    {!order.isDelivered && order.isPaid && (
                                        <button
                                            onClick={() => markAsDeliveredHandler(order._id)}
                                            disabled={processingId === order._id}
                                            className={`text-green-600 hover:text-green-900 p-1.5 rounded-full hover:bg-green-50 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed`}
                                            title="ทำเครื่องหมายว่าจัดส่งแล้ว"
                                        >
                                            {processingId === order._id ? '...' : <FaTruck />}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* 1. Sidebar */}
            <AdminSidebar />

            {/* 2. Main Content */}
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
                    จัดการคำสั่งซื้อทั้งหมด
                </h1>

                {renderContent()}
            </div>
        </div>
    );
};

export default OrdersPage;