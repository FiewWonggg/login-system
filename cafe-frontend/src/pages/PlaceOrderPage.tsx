import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CheckoutSteps from '../components/CheckoutSteps';

// 💡 ฟังก์ชันช่วยคำนวณและแสดงเลขทศนิยม 2 ตำแหน่ง
const addDecimals = (num: number): number => {
    // ปัดเศษให้เหลือ 2 ตำแหน่ง
    return Math.round(num * 100) / 100;
};

const PlaceOrderPage: React.FC = () => {
    const { state, dispatch } = useContext(CartContext);
    const navigate = useNavigate();

    const { cartItems, shippingAddress, paymentMethod } = state;

    // ---------------------------------------------------
    // 1. Logic การคำนวณราคา
    // ---------------------------------------------------

    // a. ราคารวมสินค้า (ไม่รวมค่าจัดส่ง/ภาษี)
    const itemsPrice = addDecimals(
        cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    );

    // b. ค่าจัดส่ง (Shipping Price)
    // 💡 ตัวอย่าง: ถ้าสินค้าราคาเกิน 2000 บาท จัดส่งฟรี (0 บาท), ไม่งั้นคิด 100 บาท
    const shippingPrice = addDecimals(itemsPrice > 2000 ? 0 : 100);

    // c. ภาษี (Tax Price)
    // 💡 ตัวอย่าง: ภาษี 7% จากราคารวมสินค้า
    const taxPrice = addDecimals(Number((itemsPrice * 0.07).toFixed(2)));

    // d. ราคาทั้งหมด (Total Price)
    const totalPrice = addDecimals(itemsPrice + shippingPrice + taxPrice);

    // ---------------------------------------------------
    // 2. Effect: ตรวจสอบความพร้อมก่อนสั่งซื้อ
    // ---------------------------------------------------
    useEffect(() => {
        // 💡 ถ้าไม่มีที่อยู่จัดส่ง หรือ ไม่มีวิธีการชำระเงิน ให้กลับไปกรอก
        if (!shippingAddress) {
            navigate('/shipping');
        } else if (!paymentMethod) {
            navigate('/paymentmethod');
        } else if (cartItems.length === 0) {
            // ถ้าไม่มีสินค้าในตะกร้า ก็ไม่ควรสั่ง
            navigate('/cart');
        }
    }, [shippingAddress, paymentMethod, cartItems, navigate]);

    // ---------------------------------------------------
    // 3. Handler: จัดการการสั่งซื้อ
    // ---------------------------------------------------
    const placeOrderHandler = () => {
        // 💡 ในการทำงานจริง ตรงนี้คือ Logic การเรียก API Backend เพื่อสร้าง Order

        // ** (Mock API Call Simulation) **
        console.log("Attempting to create order with the following data:");
        const orderData = {
            orderItems: cartItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
            // ในทางปฏิบัติ ต้องมี userId และ token ด้วย
        };
        console.log(orderData);

        // 💡 เมื่อสั่งซื้อสำเร็จ:

        // 1. Dispatch Action ล้างตะกร้าสินค้า
        dispatch({ type: 'CART_CLEAR_ITEMS' });

        // 2. นำทางไปยังหน้ารายละเอียดคำสั่งซื้อ (สมมติว่า Order ID คือ '12345')
        // ในการทำงานจริง Order ID จะได้มาจาก API Response
        navigate(`/order/12345`);
    };

    return (
        <div className="container mx-auto p-6">
            <CheckoutSteps step1 step2 step3 step4 />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* --------------------------------------------------- */}
                {/* 📜 คอลัมน์ซ้าย: สรุปข้อมูลการจัดส่งและการชำระเงิน (2/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-2 space-y-8">

                    {/* ส่วนที่ 1: ที่อยู่จัดส่ง */}
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700">ที่อยู่จัดส่ง</h2>
                        <p className="text-gray-700">
                            <span className="font-semibold">ที่อยู่:</span> {shippingAddress?.address}, {shippingAddress?.city}, {shippingAddress?.postalCode}
                        </p>
                        <p className="text-gray-700">
                            <span className="font-semibold">ประเทศ:</span> {shippingAddress?.country}
                        </p>
                    </div>

                    {/* ส่วนที่ 2: วิธีการชำระเงิน */}
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700">วิธีการชำระเงิน</h2>
                        <p className="text-gray-700">
                            <span className="font-semibold">ช่องทาง:</span> {paymentMethod}
                        </p>
                    </div>

                    {/* ส่วนที่ 3: รายการสินค้า */}
                    <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4 text-green-700">รายการสินค้า</h2>
                        {cartItems.length === 0 ? (
                            <p className="text-lg text-gray-500">ตะกร้าสินค้าว่างเปล่า</p>
                        ) : (
                            <ul className="space-y-4">
                                {cartItems.map((item, index) => (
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
                                                {item.quantity} x {item.price.toFixed(2)} บาท
                                                = **{(item.quantity * item.price).toFixed(2)}** บาท
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                {/* --------------------------------------------------- */}
                {/* 💳 คอลัมน์ขวา: สรุปคำสั่งซื้อ (1/3) */}
                {/* --------------------------------------------------- */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-2xl border border-green-300 sticky top-4">
                        <h2 className="text-3xl font-extrabold mb-6 text-center text-green-800">
                            สรุปคำสั่งซื้อ
                        </h2>

                        <div className="space-y-3 text-lg">
                            {/* ราคาสินค้า */}
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-700">ราคาสินค้า:</span>
                                <span className="font-semibold">{itemsPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* ค่าจัดส่ง */}
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-700">ค่าจัดส่ง:</span>
                                <span className="font-semibold">{shippingPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* ภาษี */}
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-700">ภาษี (7%):</span>
                                <span className="font-semibold">{taxPrice.toFixed(2)} บาท</span>
                            </div>

                            {/* ยอดรวมทั้งหมด */}
                            <div className="flex justify-between pt-4 text-xl font-bold text-green-700 border-t-2 border-green-200">
                                <span>ยอดรวมทั้งหมด:</span>
                                <span>{totalPrice.toFixed(2)} บาท</span>
                            </div>
                        </div>

                        {/* ปุ่มสั่งซื้อ */}
                        <button
                            type="button"
                            className={`w-full mt-6 py-3 rounded-lg text-xl font-semibold transition duration-300 ${cartItems.length === 0
                                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                                    : 'bg-green-600 text-white hover:bg-green-700'
                                }`}
                            disabled={cartItems.length === 0}
                            onClick={placeOrderHandler}
                        >
                            สั่งซื้อสินค้า
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderPage;