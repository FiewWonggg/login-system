import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// 💡 Icon: อาจต้องติดตั้ง library เช่น react-icons
import { FaCheckCircle, FaTimesCircle, FaShippingFast } from 'react-icons/fa';

// 💡 Mockup Data: เนื่องจากเรายังไม่ได้สร้าง API Backend จริง
// เราจึงใช้ข้อมูลจำลอง Order เพื่อให้ Frontend ทำงานได้
interface IOrder {
    _id: string;
    user: { _id: string; name: string; email: string };
    orderItems: { name: string; qty: number; image: string; price: number; product: string }[];
    shippingAddress: { address: string; city: string; postalCode: string; country: string };
    paymentMethod: string;
    itemsPrice: number;
    shippingPrice: number;
    taxPrice: number;
    totalPrice: number;
    isPaid: boolean;
    paidAt: string | null;
    isDelivered: boolean;
    deliveredAt: string | null;
    createdAt: string;
}

// 💡 จำลองการดึงข้อมูล Order (Mock API Service)
const fetchOrderById = async (id: string): Promise<IOrder> => {
    // ** ในความเป็นจริง: ใช้ axios.get(`/api/orders/${id}`) **

    // จำลองการหน่วงเวลา
    await new Promise(resolve => setTimeout(resolve, 500));

    // ข้อมูลจำลองสำหรับ ID '12345'
    return {
        _id: id,
        user: { _id: 'user123', name: 'ลูกค้า ทดสอบ', email: 'test@example.com' },
        orderItems: [
            { name: 'สินค้าเขียวพรีเมียม', qty: 2, image: '/images/mock-product1.jpg', price: 500.00, product: 'prod1' },
            { name: 'แก้วกาแฟโลโก้ร้าน', qty: 1, image: '/images/mock-product2.jpg', price: 150.00, product: 'prod2' },
        ],
        shippingAddress: { address: '123/45 ถนนหลัก', city: 'กรุงเทพฯ', postalCode: '10110', country: 'Thailand' },
        paymentMethod: 'PayPal',
        itemsPrice: 1150.00, // (2*500) + (1*150)
        shippingPrice: 100.00,
        taxPrice: 80.50, // 7% ของ 1150
        totalPrice: 1330.50,
        isPaid: false, // 💡 สถานะเริ่มต้น
        paidAt: null,
        isDelivered: false, // 💡 สถานะเริ่มต้น
        deliveredAt: null,
        createdAt: new Date().toISOString(),
    };
};


const OrderDetailsPage: React.FC = () => {
    const { id: orderId } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state: authState } = useContext(AuthContext);

    const [order, setOrder] = useState<IOrder | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // 💡 1. ดึงข้อมูล Order เมื่อ Component Mount
    useEffect(() => {
        if (!authState.userInfo) {
            // ป้องกันถ้าผู้ใช้หลุด Login
            navigate('/login');
            return;
        }

        if (orderId) {
            const getOrder = async () => {
                try {
                    setLoading(true);
                    const data = await fetchOrderById(orderId);

                    // 💡 ตรวจสอบสิทธิ์ (ผู้ใช้คนนี้ต้องเป็นเจ้าของ Order หรือเป็น Admin)
                    if (data.user._id !== authState.userInfo?._id && !authState.userInfo?.isAdmin) {
                        setError('คุณไม่มีสิทธิ์เข้าถึงคำสั่งซื้อนี้');
                        setLoading(false);
                        return;
                    }

                    setOrder(data);
                    setLoading(false);
                } catch (err: any) {
                    setError('ไม่พบคำสั่งซื้อนี้ หรือเกิดข้อผิดพลาดในการดึงข้อมูล');
                    setLoading(false);
                }
            };
            getOrder();
        } else {
            setError('ไม่พบ ID คำสั่งซื้อ');
            setLoading(false);
        }
    }, [orderId, authState.userInfo, navigate]);

    if (loading) {
        return <div className="text-center p-10 text-xl text-green-600">กำลังโหลดคำสั่งซื้อ... ⏳</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-xl text-red-600">Error: {error}</div>;
    }

    if (!order) {
        return <div className="text-center p-10 text-xl text-gray-500">ไม่พบข้อมูลคำสั่งซื้อ</div>;
    }

    // 💡 ฟังก์ชัน Format Date
    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'ยังไม่ระบุ';
        return new Date(dateString).toLocaleDateString('th-TH', {
            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-green-800">
                รายละเอียดคำสั่งซื้อ #{order._id}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* --------------------------------------------------- */}
                {/* 📜 คอลัมน์ซ้าย: รายละเอียด Order (2/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-2 space-y-8">

                    {/* ส่วนที่ 1: สถานะการชำระเงินและการจัดส่ง */}
                    <div className="bg-white p-6 rounded-xl shadow border border-green-100 space-y-4">
                        <h2 className="text-2xl font-bold border-b pb-2 text-green-700">สถานะ</h2>

                        {/* สถานะการชำระเงิน */}
                        <div className={`flex items-center text-lg font-semibold ${order.isPaid ? 'text-green-600' : 'text-red-500'}`}>
                            {order.isPaid ? (
                                <FaCheckCircle className="mr-2" />
                            ) : (
                                <FaTimesCircle className="mr-2" />
                            )}
                            {order.isPaid ? `ชำระเงินแล้ว (${formatDate(order.paidAt)})` : 'รอการชำระเงิน'}
                        </div>

                        {/* สถานะการจัดส่ง */}
                        <div className={`flex items-center text-lg font-semibold ${order.isDelivered ? 'text-green-600' : 'text-yellow-600'}`}>
                            {order.isDelivered ? (
                                <FaShippingFast className="mr-2" />
                            ) : (
                                <FaTimesCircle className="mr-2" />
                            )}
                            {order.isDelivered ? `จัดส่งแล้ว (${formatDate(order.deliveredAt)})` : 'กำลังเตรียมการจัดส่ง'}
                        </div>
                    </div>

                    {/* ส่วนที่ 2: ที่อยู่จัดส่ง */}
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700 border-b pb-2">ที่อยู่จัดส่ง</h2>
                        <p className="text-gray-700">
                            <span className="font-semibold">ผู้รับ:</span> {order.user.name} ({order.user.email})
                        </p>
                        <p className="text-gray-700">
                            <span className="font-semibold">ที่อยู่:</span> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                    </div>

                    {/* ส่วนที่ 3: รายการสินค้าที่สั่ง */}
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700 border-b pb-2">รายการสินค้าที่สั่ง</h2>
                        <ul className="space-y-4">
                            {order.orderItems.map((item, index) => (
                                <li key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                                    <div className="flex items-center space-x-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-16 h-16 object-cover rounded-lg"
                                        />
                                        <span className="text-gray-800 font-medium">
                                            {item.name}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-gray-600">
                                            {item.qty} x {item.price.toFixed(2)} บาท
                                            = **{(item.qty * item.price).toFixed(2)}** บาท
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* --------------------------------------------------- */}
                {/* 💳 คอลัมน์ขวา: สรุปยอดและปุ่มชำระเงิน (1/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-2xl border border-green-300 sticky top-4">
                        <h2 className="text-3xl font-extrabold mb-6 text-center text-green-800">
                            สรุปยอดชำระ
                        </h2>

                        <div className="space-y-3 text-lg">
                            {/* ราคาสินค้า */}
                            <div className="flex justify-between">
                                <span className="text-gray-700">ราคาสินค้า:</span>
                                <span className="font-semibold">{order.itemsPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* ค่าจัดส่ง */}
                            <div className="flex justify-between">
                                <span className="text-gray-700">ค่าจัดส่ง:</span>
                                <span className="font-semibold">{order.shippingPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* ภาษี */}
                            <div className="flex justify-between">
                                <span className="text-gray-700">ภาษี:</span>
                                <span className="font-semibold">{order.taxPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* วิธีชำระเงิน */}
                            <div className="flex justify-between border-b pb-4">
                                <span className="text-gray-700">วิธีชำระเงิน:</span>
                                <span className="font-semibold">{order.paymentMethod}</span>
                            </div>

                            {/* ยอดรวมทั้งหมด */}
                            <div className="flex justify-between pt-4 text-xl font-bold text-green-700 border-t-2 border-green-200">
                                <span>ยอดรวมทั้งหมด:</span>
                                <span>{order.totalPrice.toFixed(2)} บาท</span>
                            </div>
                        </div>

                        {/* ปุ่มชำระเงิน (แสดงเฉพาะเมื่อยังไม่ชำระและใช้วิธีที่ต้องชำระทันที) */}
                        {!order.isPaid && order.paymentMethod !== 'CashOnDelivery' && (
                            <button
                                type="button"
                                className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition duration-300"
                                onClick={() => alert('จำลองการนำไปหน้า Payment Gateway / PayPal')}
                            >
                                ชำระเงินทันที
                            </button>
                        )}

                        {/* 💡 ในทางปฏิบัติ จะมีการเรียก API เพื่ออัปเดตสถานะ isPaid หลังจากการชำระเงินสำเร็จ */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsPage;