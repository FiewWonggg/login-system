import React from 'react';
import { FaCoffee } from 'react-icons/fa';

const Footer: React.FC = () => {
    // ดึงปีปัจจุบันเพื่อแสดงใน Copyright
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-800 text-white p-6 mt-12 shadow-inner">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">

                {/* 1. Brand/Logo */}
                <div className="mb-4 md:mb-0 flex items-center">
                    <FaCoffee className="text-green-400 text-2xl mr-2" />
                    <span className="text-xl font-bold">Coffee Shop E-commerce</span>
                </div>

                {/* 2. Copyright */}
                <p className="text-sm text-gray-400">
                    &copy; {currentYear} All Rights Reserved. | สร้างสรรค์โดย AI Assistant (Gemini)
                </p>

                {/* 3. Quick Links (Optional) */}
                <div className="space-x-4 text-sm mt-4 md:mt-0">
                    <a href="#" className="text-gray-400 hover:text-green-400 transition duration-200">นโยบายความเป็นส่วนตัว</a>
                    <span className="text-gray-500">|</span>
                    <a href="#" className="text-gray-400 hover:text-green-400 transition duration-200">ข้อกำหนดการใช้งาน</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;