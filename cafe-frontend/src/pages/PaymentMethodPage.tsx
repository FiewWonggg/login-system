import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CheckoutSteps from '../components/CheckoutSteps';

const PaymentMethodPage: React.FC = () => {
    const { state, dispatch } = useContext(CartContext);
    const navigate = useNavigate();

    const { shippingAddress, paymentMethod: savedPaymentMethod } = state;

    // 💡 1. ตรวจสอบที่อยู่จัดส่ง: ถ้ายังไม่มี ให้กลับไปหน้า shipping
    useEffect(() => {
        if (!shippingAddress) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    // 2. State สำหรับวิธีการชำระเงินที่เลือก (ใช้ค่าที่บันทึกไว้เป็นค่าเริ่มต้น)
    const [paymentMethod, setPaymentMethod] = useState(savedPaymentMethod || 'PayPal');

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        // 3. Dispatch Action เพื่อบันทึกวิธีการชำระเงิน
        dispatch({
            type: 'CART_SAVE_PAYMENT_METHOD',
            payload: paymentMethod,
        });

        // 4. นำทางไปยังหน้าสรุปคำสั่งซื้อ
        navigate('/placeorder');
    };

    return (
        <div className="container mx-auto p-6">
            <CheckoutSteps step1 step2 step3 />

            <div className="flex justify-center items-start">
                <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg border border-green-200">
                    <h1 className="text-3xl font-bold mb-6 text-center text-green-700">
                        เลือกวิธีการชำระเงิน
                    </h1>

                    <form onSubmit={submitHandler}>

                        <div className="mb-6 space-y-4">

                            {/* ตัวเลือกที่ 1: PayPal หรือบัตรเครดิต/เดบิต */}
                            <div className="flex items-center p-4 border rounded-lg bg-gray-50">
                                <input
                                    id="paypal"
                                    name="paymentMethod"
                                    type="radio"
                                    value="PayPal"
                                    checked={paymentMethod === 'PayPal'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500"
                                />
                                <label
                                    htmlFor="paypal"
                                    className="ml-3 text-lg font-medium text-gray-900 cursor-pointer"
                                >
                                    PayPal หรือบัตรเครดิต/เดบิต
                                </label>
                            </div>

                            {/* ตัวเลือกที่ 2: Stripe (สมมติว่าเป็นอีกตัวเลือก) */}
                            <div className="flex items-center p-4 border rounded-lg bg-gray-50">
                                <input
                                    id="stripe"
                                    name="paymentMethod"
                                    type="radio"
                                    value="Stripe"
                                    checked={paymentMethod === 'Stripe'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500"
                                />
                                <label
                                    htmlFor="stripe"
                                    className="ml-3 text-lg font-medium text-gray-900 cursor-pointer"
                                >
                                    Stripe (บัตรเครดิต/เดบิต)
                                </label>
                            </div>

                            {/* ตัวเลือกที่ 3: เก็บเงินปลายทาง (Cash on Delivery) */}
                            <div className="flex items-center p-4 border rounded-lg bg-gray-50">
                                <input
                                    id="cod"
                                    name="paymentMethod"
                                    type="radio"
                                    value="CashOnDelivery"
                                    checked={paymentMethod === 'CashOnDelivery'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500"
                                />
                                <label
                                    htmlFor="cod"
                                    className="ml-3 text-lg font-medium text-gray-900 cursor-pointer"
                                >
                                    เก็บเงินปลายทาง (COD)
                                </label>
                            </div>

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

export default PaymentMethodPage;