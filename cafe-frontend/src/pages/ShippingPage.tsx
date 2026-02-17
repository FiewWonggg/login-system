import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CheckoutSteps from '../components/CheckoutSteps'; // 💡 ต้องสร้าง Component นี้ในภายหลัง

const ShippingPage: React.FC = () => {
    const { state, dispatch } = useContext(CartContext);
    const navigate = useNavigate();

    // ดึงข้อมูล Address เดิมจาก Context มาใช้เป็น Initial State
    const { shippingAddress } = state;

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        // 1. Dispatch Action เพื่อบันทึกข้อมูลที่อยู่
        dispatch({
            type: 'CART_SAVE_SHIPPING_ADDRESS',
            payload: { address, city, postalCode, country },
        });

        // 2. นำทางไปยังหน้าเลือกวิธีการชำระเงิน
        navigate('/paymentmethod'); // 💡 เราจะใช้ Route ใหม่: /paymentmethod
    };

    return (
        <div className="container mx-auto p-6">
            {/* 💡 ขั้นตอน Checkout (สร้างในขั้นตอนถัดไป) */}
            <CheckoutSteps step1 step2 /> 

            <div className="flex justify-center items-start">
                <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg border border-green-200">
                    <h1 className="text-3xl font-bold mb-6 text-center text-green-700">
                        ที่อยู่จัดส่ง
                    </h1>
                    
                    <form onSubmit={submitHandler}>
                        
                        {/* 1. Address */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">
                                ที่อยู่
                            </label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                type="text"
                                id="address"
                                placeholder="บ้านเลขที่, ถนน, ซอย"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </div>

                        {/* 2. City */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="city">
                                จังหวัด / เมือง
                            </label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                type="text"
                                id="city"
                                placeholder="เช่น กรุงเทพฯ"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                required
                            />
                        </div>

                        {/* 3. Postal Code */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="postalCode">
                                รหัสไปรษณีย์
                            </label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                type="text"
                                id="postalCode"
                                placeholder="เช่น 10000"
                                value={postalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                                required
                            />
                        </div>

                        {/* 4. Country */}
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="country">
                                ประเทศ
                            </label>
                            <input
                                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                type="text"
                                id="country"
                                placeholder="เช่น Thailand"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                required
                            />
                        </div>

                        {/* ปุ่มดำเนินการต่อ */}
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-green-700 transition duration-300"
                        >
                            ดำเนินการต่อ
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ShippingPage;