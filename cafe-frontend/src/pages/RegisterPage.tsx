// ไฟล์: src/pages/RegisterPage.tsx

import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const RegisterPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { state, dispatch } = useContext(AuthContext);
    const navigate = useNavigate();

    // หาก Login แล้ว ให้ Redirect ไปหน้าหลัก
    useEffect(() => {
        if (state.userInfo) {
            navigate('/');
        }
    }, [state.userInfo, navigate]);

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError('รหัสผ่านไม่ตรงกัน');
            return;
        }

        setLoading(true);

        try {
            const { data } = await axios.post('/api/auth/register', { name, email, password });

            // อัปเดต Global State
            dispatch({
                type: 'USER_LOGIN',
                payload: {
                    ...data,
                    isAdmin: data.isAdmin || false
                }
            });

            // ไปหน้าหลัก
            navigate('/');

        } catch (err: any) {
            const errorMessage = err.response && err.response.data.message
                ? err.response.data.message
                : err.message;
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white rounded-lg shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold mb-6 text-center text-green-600">สมัครสมาชิก</h1>

                {/* แสดง Error message */}
                {error && (
                    <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                        {error}
                    </div>
                )}
                {loading && <div className="text-center text-green-600">กำลังโหลด...</div>}

                <form onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">ชื่อ</label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">อีเมล</label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">รหัสผ่าน</label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">ยืนยันรหัสผ่าน</label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-green-300"
                        type="submit"
                        disabled={loading}
                    >
                        สมัครสมาชิก
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <p className="text-gray-600">
                        มีบัญชีอยู่แล้ว? <Link to="/login" className="text-green-600 hover:text-green-800 font-bold">เข้าสู่ระบบ</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;