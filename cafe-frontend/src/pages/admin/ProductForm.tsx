import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { FaSave, FaArrowLeft } from 'react-icons/fa';

// 💡 Mockup Service: จำลองการดึงข้อมูลสินค้าเฉพาะรายการ (สำหรับโหมดแก้ไข)
interface IProductDetail {
    _id: string;
    name: string;
    price: number;
    description: string;
    image: string; // URL รูปภาพ
    brand: string;
    category: string;
    stock: number;
    rating: number;
    numReviews: number;
}

const fetchProductDetail = async (id: string): Promise<IProductDetail> => {
    // ** ในความเป็นจริง: ใช้ axios.get(`/api/admin/products/${id}`) **
    await new Promise(resolve => setTimeout(resolve, 500));

    // ข้อมูลจำลองสำหรับสินค้าที่กำลังแก้ไข
    return {
        _id: id,
        name: 'Premium Espresso Beans 500g',
        price: 650.00,
        description: 'เมล็ดกาแฟอาราบิก้าคั่วเข้มพิเศษ คัดสรรจากแหล่งปลูกที่ดีที่สุด ให้รสชาติเข้มข้น มีบอดี้เต็ม เหมาะสำหรับทำเอสเปรสโซ่และกาแฟนม.',
        image: '/images/mock-product1.jpg',
        brand: 'Arabica King',
        category: 'Coffee Beans',
        stock: 150,
        rating: 4.5,
        numReviews: 12,
    };
};


const ProductForm: React.FC = () => {
    // ดึง ID จาก URL (ถ้ามี)
    const { id: productId } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // 💡 1. State สำหรับฟอร์ม (ค่าเริ่มต้น)
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState(''); // ใช้เป็น URL ในการทำงาน Mock
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [stock, setStock] = useState(0);
    const [description, setDescription] = useState('');

    const [loading, setLoading] = useState(false);
    const [loadingDetail, setLoadingDetail] = useState(true); // ใช้สำหรับโหมดแก้ไข
    const [error, setError] = useState<string | null>(null);

    // 💡 2. Effect: โหลดข้อมูลเมื่ออยู่ในโหมดแก้ไข (มี productId)
    useEffect(() => {
        if (productId) {
            const loadProduct = async () => {
                try {
                    setLoadingDetail(true);
                    const product = await fetchProductDetail(productId);

                    // ตั้งค่า State ด้วยข้อมูลที่ดึงมา
                    setName(product.name);
                    setPrice(product.price);
                    setImage(product.image);
                    setBrand(product.brand);
                    setCategory(product.category);
                    setStock(product.stock);
                    setDescription(product.description);

                    setLoadingDetail(false);

                } catch (err) {
                    setError('ไม่พบข้อมูลสินค้า หรือเกิดข้อผิดพลาดในการดึงข้อมูล');
                    setLoadingDetail(false);
                }
            };
            loadProduct();
        } else {
            // โหมดเพิ่มสินค้า: กำหนดค่าเริ่มต้น และหยุด Loading Detail ทันที
            setLoadingDetail(false);
        }
    }, [productId]);


    // 💡 3. Handler: จัดการการส่งฟอร์ม (เพิ่ม/แก้ไข)
    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const productData = { name, price, image, brand, category, stock, description };

        try {
            if (productId) {
                // ** โหมดแก้ไข: ใช้ axios.put(`/api/admin/products/${productId}`, productData) **
                console.log(`[Mock Update] สินค้า ID ${productId}: `, productData);
                await new Promise(resolve => setTimeout(resolve, 800));
                alert(`แก้ไขสินค้า ${productId} สำเร็จ!`);
            } else {
                // ** โหมดเพิ่ม: ใช้ axios.post('/api/admin/products', productData) **
                console.log('[Mock Create] สินค้าใหม่: ', productData);
                await new Promise(resolve => setTimeout(resolve, 800));
                alert(`เพิ่มสินค้าใหม่สำเร็จ!`);
            }

            // นำทางกลับไปยังหน้ารายการสินค้า
            navigate('/admin/products');

        } catch (err) {
            setError('เกิดข้อผิดพลาดในการบันทึกข้อมูลสินค้า');
        } finally {
            setLoading(false);
        }
    };

    const title = productId ? `แก้ไขสินค้า: ${name || productId}` : 'เพิ่มสินค้าใหม่';

    if (loadingDetail) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <AdminSidebar />
                <div className="flex-1 p-8 text-center text-xl text-green-600">กำลังโหลดข้อมูลสินค้า...</div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <AdminSidebar />

            <div className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        {title}
                    </h1>
                    <button
                        onClick={() => navigate('/admin/products')}
                        className="flex items-center bg-gray-300 text-gray-800 py-2 px-4 rounded-lg text-lg font-semibold hover:bg-gray-400 transition duration-300 shadow-md"
                    >
                        <FaArrowLeft className="mr-2" /> กลับไปหน้ารายการ
                    </button>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-4xl mx-auto border border-green-200">

                    {error && (
                        <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submitHandler}>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* 1. Name */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">ชื่อสินค้า</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 2. Price */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">ราคา (บาท)</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="number"
                                    id="price"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                    min="0"
                                    required
                                />
                            </div>

                            {/* 3. Brand */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="brand">แบรนด์</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="brand"
                                    value={brand}
                                    onChange={(e) => setBrand(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 4. Category */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="category">หมวดหมู่</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                />
                            </div>

                            {/* 5. Stock */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="stock">จำนวนคงเหลือ</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="number"
                                    id="stock"
                                    value={stock}
                                    onChange={(e) => setStock(Number(e.target.value))}
                                    min="0"
                                    required
                                />
                            </div>

                            {/* 6. Image (Mock URL Upload) */}
                            <div className="col-span-1">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">URL รูปภาพ</label>
                                <input
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    type="text"
                                    id="image"
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                    placeholder="URL รูปภาพสินค้า"
                                    required
                                />
                                {image && (
                                    <img src={image} alt="Preview" className="w-24 h-24 object-cover mt-2 rounded-lg border" />
                                )}
                            </div>

                            {/* 7. Description */}
                            <div className="col-span-full">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">รายละเอียดสินค้า</label>
                                <textarea
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[150px]"
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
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
                                    {productId ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า'}
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProductForm;