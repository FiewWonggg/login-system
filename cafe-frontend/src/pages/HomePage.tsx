import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../api/productService'; // นำเข้าเฉพาะ function
import type { IProduct } from '../api/productService'; // 💡 แก้ไข: นำเข้าเป็น type-only

const HomePage: React.FC = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
                setLoading(false);
            } catch (err: any) {
                // ดึงข้อความ error จาก response ถ้ามี
                const errorMessage = err.response && err.response.data.message 
                                   ? err.response.data.message 
                                   : 'ไม่สามารถดึงข้อมูลสินค้าได้';
                setError(errorMessage);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="text-center p-10 text-xl text-green-600">
                กำลังโหลดสินค้า... ⏳
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center p-10 text-xl text-red-600">
                Error: {error}
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-green-800">
                สินค้าทั้งหมดในร้าน 🛒
            </h1>
            
            {products.length === 0 && (
                <div className="text-center text-xl text-gray-500">
                    ไม่พบสินค้าในระบบ
                </div>
            )}

            {/* แสดงสินค้าในรูปแบบ Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default HomePage;