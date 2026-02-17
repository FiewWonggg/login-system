import React from 'react';
import { Link } from 'react-router-dom';

interface CheckoutStepsProps {
    step1?: boolean; // Cart
    step2?: boolean; // Shipping
    step3?: boolean; // Payment Method
    step4?: boolean; // Place Order / Payment
}

const CheckoutSteps: React.FC<CheckoutStepsProps> = ({ step1, step2, step3, step4 }) => {
    return (
        <div className="flex justify-center mb-8 space-x-2">

            {/* 1. Sign In (Cart is Protected, so assume logged in or redirected) */}
            <Link to='/cart' className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${step1 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                }`}>
                1. ตะกร้าสินค้า
            </Link>

            {/* 2. Shipping */}
            <Link to='/shipping' className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${step2 ? 'bg-green-600 text-white' : (step1 ? 'bg-gray-200 text-gray-500 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-default')
                }`}>
                2. จัดส่ง
            </Link>

            {/* 3. Payment Method */}
            <Link to='/paymentmethod' className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${step3 ? 'bg-green-600 text-white' : (step2 ? 'bg-gray-200 text-gray-500 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-default')
                }`}>
                3. วิธีชำระเงิน
            </Link>

            {/* 4. Place Order / Payment */}
            <Link to='/placeorder' className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${step4 ? 'bg-green-600 text-white' : (step3 ? 'bg-gray-200 text-gray-500 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-default')
                }`}>
                4. สรุปคำสั่งซื้อ
            </Link>
        </div>
    );
};

export default CheckoutSteps;