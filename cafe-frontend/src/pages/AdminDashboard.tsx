import { useEffect, useState } from "react";

interface Order {
    _id: string;
    user: { name: string; email: string };
    totalPrice: number;
    paymentMethod: string;
    isPaid: boolean;
    isDelivered: boolean;
    paymentSlip?: string;
    createdAt: string;
}

export default function AdminDashboard() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            const res = await fetch("http://localhost:5000/api/orders");
            const data = await res.json();
            setOrders(data);
            setLoading(false);
        };
        fetchOrders();
    }, []);

    const handleDeliver = async (id: string) => {
        const res = await fetch(`http://localhost:5000/api/orders/${id}/deliver`, {
            method: "PUT",
        });
        if (res.ok) {
            alert("✅ อัปเดตสถานะจัดส่งสำเร็จ");
            setOrders((prev) =>
                prev.map((order) =>
                    order._id === id ? { ...order, isDelivered: true } : order
                )
            );
        } else {
            alert("❌ ไม่สามารถอัปเดตได้");
        }
    };

    if (loading) return <p className="text-center mt-10">⏳ กำลังโหลด...</p>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
                📦 แดชบอร์ดผู้ดูแลระบบ
            </h1>

            <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
                <table className="min-w-full border">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th className="p-3">ลูกค้า</th>
                            <th className="p-3">อีเมล</th>
                            <th className="p-3">ยอดรวม</th>
                            <th className="p-3">ช่องทาง</th>
                            <th className="p-3">สถานะชำระ</th>
                            <th className="p-3">สถานะจัดส่ง</th>
                            <th className="p-3">สลิป</th>
                            <th className="p-3">การจัดการ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr
                                key={order._id}
                                className="border-b hover:bg-green-50 transition"
                            >
                                <td className="p-3">{order.user?.name || "-"}</td>
                                <td className="p-3">{order.user?.email || "-"}</td>
                                <td className="p-3 text-right">
                                    {order.totalPrice.toFixed(2)} ฿
                                </td>
                                <td className="p-3">{order.paymentMethod}</td>
                                <td
                                    className={`p-3 font-semibold ${order.isPaid ? "text-green-600" : "text-red-500"
                                        }`}
                                >
                                    {order.isPaid ? "ชำระแล้ว" : "ยังไม่ชำระ"}
                                </td>
                                <td
                                    className={`p-3 font-semibold ${order.isDelivered ? "text-green-600" : "text-yellow-600"
                                        }`}
                                >
                                    {order.isDelivered ? "ส่งแล้ว" : "รอจัดส่ง"}
                                </td>
                                <td className="p-3">
                                    {order.paymentSlip ? (
                                        <a
                                            href={`http://localhost:5000${order.paymentSlip}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-500 underline"
                                        >
                                            ดูสลิป
                                        </a>
                                    ) : (
                                        "-"
                                    )}
                                </td>
                                <td className="p-3">
                                    {!order.isDelivered && (
                                        <button
                                            onClick={() => handleDeliver(order._id)}
                                            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                        >
                                            ส่งสินค้า
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
