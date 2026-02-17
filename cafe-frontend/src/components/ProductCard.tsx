import { Link } from 'react-router-dom';
import type { IProduct } from '../api/productService';
import { FaStar } from 'react-icons/fa';

interface ProductCardProps {
    product: IProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {

    // Logic สำหรับแสดงดาว (ไม่มี hasHalfStar แล้ว)
    const renderRating = () => {
        const stars = [];
        const roundedRating = Math.round(product.rating * 2) / 2; // ปัดเศษให้เป็น 0.5 ที่ใกล้ที่สุด

        for (let i = 0; i < 5; i++) {
            if (i + 0.5 <= roundedRating) {
                // ถ้า rating มากกว่าหรือเท่ากับ i + 0.5 (จัดการดาวครึ่งดวงถ้าต้องการ)
                stars.push(<FaStar key={i} className="text-yellow-500 text-base" />);
            } else {
                stars.push(<FaStar key={i} className="text-gray-300 text-base" />);
            }
        }
        return stars;
    };

    // ... (ส่วน return เดิม) ...

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl overflow-hidden transform hover:scale-[1.02] transition duration-300 border border-gray-100">

            {/* 🖼️ รูปภาพสินค้า */}
            <Link to={`/product/${product._id}`}>
                <img
                    src={product.image || 'placeholder.jpg'}
                    alt={product.name}
                    className="w-full h-48 object-cover hover:opacity-90 transition duration-300"
                />
            </Link>

            <div className="p-4">
                {/* 🏷️ ชื่อสินค้า */}
                <Link to={`/product/${product._id}`}>
                    <h3 className="text-xl font-bold mb-1 hover:text-green-600 transition duration-300 truncate text-gray-800">
                        {product.name}
                    </h3>
                </Link>

                {/* 🌟 คะแนนรีวิว */}
                <div className="flex items-center mb-2">
                    {renderRating()}
                    <span className="ml-2 text-gray-500 text-xs">({product.numReviews} รีวิว)</span>
                </div>

                {/* 💰 ราคา */}
                <p className="text-2xl font-extrabold text-green-700 mb-4">
                    ฿{product.price.toFixed(2)}
                </p>

                {/* 🛒 ปุ่มเพิ่มลงตะกร้า */}
                <button
                    className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition duration-300 disabled:bg-gray-400"
                    disabled={product.stock === 0}
                >
                    {product.stock > 0 ? 'เพิ่มลงตะกร้า' : 'สินค้าหมด'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;