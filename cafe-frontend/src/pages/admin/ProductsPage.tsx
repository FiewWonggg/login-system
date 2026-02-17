import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

// 💡 Mockup Type: ใช้สำหรับแสดงรายการสินค้า
interface IProduct {
    _id: string;
    name: string;
    price: number;
    category: string;
    brand: string;
    stock: number;
}

// 💡 Mockup Service: จำลองการดึงข้อมูลสินค้า
const fetchProducts = async (): Promise<IProduct[]> => {
    // ** ในความเป็นจริง: ใช้ axios.get('/api/admin/products') **
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
        { _id: 'pro101', name: 'Premium Espresso Beans 500g', price: 650.00, category: 'Coffee Beans', brand: 'Arabica King', stock: 150 },
        { _id: 'pro102', name: 'Electric Burr Grinder Pro', price: 4500.00, category: 'Equipment', brand: 'GrindMaster', stock: 25 },
        { _id: 'pro103', name: 'Ceramic Pour-Over Dripper', price: 450.00, category: 'Accessories', brand: 'DripStyle', stock: 80 },
        { _id: 'pro104', name: 'Light Roast Blend 200g', price: 280.00, category: 'Coffee Beans', brand: 'Smooth Sip', stock: 50 },
    ];
};

const ProductsPage: React.FC = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);


    // 💡 1. ดึงรายการสินค้า
    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await fetchProducts();
            setProducts(data);
            setLoading(false);
        } catch (err) {
            setError('ไม่สามารถดึงรายการสินค้าได้');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // 💡 2. Handler: การเพิ่มสินค้า
    const createProductHandler = () => {
        // นำทางไปยังหน้าฟอร์มเพิ่มสินค้า
        navigate('/admin/products/add');
    };

    // 💡 3. Handler: การลบสินค้า
    const deleteHandler = async (id: string) => {
        if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?')) {
            try {
                setDeletingId(id);
                // ** ในความเป็นจริง: ใช้ axios.delete(`/api/admin/products/${id}`) **
                await new Promise(resolve => setTimeout(resolve, 500));

                // ลบออกจาก State
                setProducts(products.filter(p => p._id !== id));
                setDeletingId(null);
                alert(`สินค้า ID: ${id} ถูกลบแล้ว`); // Mock success

            } catch (err) {
                alert('เกิดข้อผิดพลาดในการลบสินค้า'); // Mock error
                setDeletingId(null);
            }
        }
    };


    const renderContent = () => {
        if (loading) {
            return <div className="text-center p-10 text-xl text-green-600">กำลังโหลดรายการสินค้า...</div>;
        }

        if (error) {
            return <div className="text-center p-10 text-xl text-red-600">Error: {error}</div>;
        }

        return (
            <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ชื่อสินค้า</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">ราคา (฿)</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">หมวดหมู่</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">จำนวนคงเหลือ</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">การดำเนินการ</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {products.map((product) => (
                            <tr key={product._id} className="hover:bg-green-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product._id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{product.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-700 font-bold">
                                    {product.price.toFixed(2)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${product.stock > 50 ? 'bg-green-100 text-green-800' :
                                            product.stock > 10 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                    {/* ปุ่มแก้ไข */}
                                    <button
                                        onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                                        className="text-blue-600 hover:text-blue-900 p-1.5 rounded-full hover:bg-blue-50 transition duration-150"
                                        title="แก้ไขสินค้า"
                                    >
                                        <FaEdit />
                                    </button>

                                    {/* ปุ่มลบ */}
                                    <button
                                        onClick={() => deleteHandler(product._id)}
                                        disabled={deletingId === product._id}
                                        className={`text-red-600 hover:text-red-900 p-1.5 rounded-full hover:bg-red-50 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed`}
                                        title="ลบสินค้า"
                                    >
                                        {deletingId === product._id ? '...' : <FaTrash />}
                                    </button>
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
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        จัดการสินค้า
                    </h1>
                    {/* ปุ่มเพิ่มสินค้า */}
                    <button
                        onClick={createProductHandler}
                        className="flex items-center bg-green-600 text-white py-2 px-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition duration-300 shadow-md"
                    >
                        <FaPlus className="mr-2" /> เพิ่มสินค้าใหม่
                    </button>
                </div>

                {renderContent()}
            </div>
        </div>
    );
};

export default ProductsPage;