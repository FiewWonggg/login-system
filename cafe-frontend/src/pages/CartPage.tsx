import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
// 💡 Icon: อาจต้องติดตั้ง library เช่น react-icons (npm install react-icons)
import { FaTrashAlt, FaShoppingCart } from 'react-icons/fa'; 

const CartPage: React.FC = () => {
    const { state, dispatch } = useContext(CartContext);
    const { cartItems } = state;
    const navigate = useNavigate();

    // 1. จัดการการลบสินค้าออกจากตะกร้า
    const handleRemoveFromCart = (id: string) => {
        dispatch({ type: 'CART_REMOVE_ITEM', payload: id });
    };

    // 2. จัดการการเปลี่ยนจำนวนสินค้า
    const handleQuantityChange = (id: string, qty: number) => {
        // ต้องหา Item ตัวเดิมเพื่อนำข้อมูลอื่น ๆ มาสร้าง Payload ใหม่
        const itemToUpdate = cartItems.find(item => item.product === id);
        
        if (itemToUpdate) {
            // Reusing the CART_ADD_ITEM logic to update the quantity
            dispatch({
                type: 'CART_ADD_ITEM',
                payload: {
                    ...itemToUpdate,
                    quantity: qty, // อัปเดตจำนวนใหม่
                }
            });
        }
    };

    // 3. คำนวณยอดรวมและจำนวนสินค้าทั้งหมด
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    // 4. ไปหน้า Checkout (ต่อไปคือ Shipping/Address Page)
    const checkoutHandler = () => {
        // As CartPage is protected, we can assume the user is logged in.
        // The next logical step is to collect shipping information.
        navigate('/shipping'); 
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto p-6 text-center h-[70vh]">
                <FaShoppingCart className="mx-auto text-9xl text-gray-400 mb-6" />
                <h1 className="text-3xl font-bold mb-4 text-gray-700">ตะกร้าสินค้าของคุณว่างเปล่า</h1>
                <p className="text-lg text-gray-500 mb-8">
                    ดูสินค้าดี ๆ และเพิ่มลงในตะกร้าสิ!
                </p>
                <Link to="/" className="bg-green-600 text-white py-3 px-6 rounded-lg text-xl font-semibold hover:bg-green-700 transition duration-300">
                    กลับไปช้อปปิ้ง
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-extrabold mb-8 text-center text-green-800">
                ตะกร้าสินค้า (รวม {totalItems} ชิ้น)
            </h1>

            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* 📝 ส่วนแสดงรายการสินค้า (ซ้าย) */}
                <div className="lg:w-8/12 space-y-4">
                    {cartItems.map((item) => (
                        <div 
                            key={item.product} 
                            className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100"
                        >
                            {/* รูปภาพ */}
                            <Link to={`/product/${item.product}`} className="w-24 h-24 flex-shrink-0 mr-4">
                                <img 
                                    src={item.image || 'placeholder.jpg'} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </Link>

                            {/* รายละเอียด */}
                            <div className="flex-grow w-full sm:w-auto text-center sm:text-left my-2 sm:my-0">
                                <Link to={`/product/${item.product}`}>
                                    <h2 className="text-lg font-semibold hover:text-green-600 truncate">{item.name}</h2>
                                </Link>
                                <p className="text-sm text-gray-500">
                                    ราคา: ฿{item.price.toFixed(2)}
                                </p>
                            </div>

                            {/* ตัวเลือกจำนวน */}
                            <div className="flex items-center space-x-2 my-2 sm:my-0 sm:ml-4">
                                <label className="text-sm font-medium">จำนวน:</label>
                                <select
                                    className="border rounded-lg p-1 text-center bg-gray-50"
                                    value={item.quantity}
                                    onChange={(e) => 
                                        handleQuantityChange(item.product, Number(e.target.value))
                                    }
                                >
                                    {[...Array(item.stock).keys()].map((x) => (
                                        <option key={x + 1} value={x + 1}>
                                            {x + 1}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            
                            {/* ราคารวมต่อรายการ */}
                            <div className="font-bold text-lg text-green-700 w-full sm:w-32 text-center my-2 sm:my-0 sm:ml-4">
                                ฿{(item.price * item.quantity).toFixed(2)}
                            </div>

                            {/* ปุ่มลบ */}
                            <button
                                type="button"
                                className="text-red-500 hover:text-red-700 transition duration-150 ml-0 sm:ml-4 p-2 rounded-full hover:bg-red-50"
                                onClick={() => handleRemoveFromCart(item.product)}
                                aria-label={`ลบ ${item.name} ออกจากตะกร้า`}
                            >
                                <FaTrashAlt />
                            </button>
                        </div>
                    ))}
                </div>

                {/* 📊 ส่วนสรุปยอด (ขวา) */}
                <div className="lg:w-4/12">
                    <div className="bg-white p-6 rounded-xl shadow-2xl sticky top-20 border border-green-200">
                        <h2 className="text-3xl font-bold mb-4 text-green-700 border-b pb-2">
                            สรุปยอด
                        </h2>
                        
                        <div className="flex justify-between text-lg mb-4">
                            <span>สินค้าทั้งหมด ({totalItems} ชิ้น):</span>
                            <span className="font-bold">฿{subtotal.toFixed(2)}</span>
                        </div>
                        
                        <div className="flex justify-between text-2xl font-extrabold text-green-800 border-t pt-4">
                            <span>ยอดชำระสุทธิ:</span>
                            <span>฿{subtotal.toFixed(2)}</span>
                        </div>

                        <button
                            type="button"
                            className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-blue-700 transition duration-300 disabled:bg-gray-400"
                            onClick={checkoutHandler}
                            disabled={cartItems.length === 0}
                        >
                            ดำเนินการชำระเงินต่อ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;