// ไฟล์: src/pages/LoginPage.tsx

import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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
        setLoading(true);

        try {
            const { data } = await axios.post('/api/auth/login', { email, password });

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
            // ดึงข้อความ error จาก Backend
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
                <h1 className="text-3xl font-bold mb-6 text-center text-green-600">เข้าสู่ระบบ</h1>

                {/* แสดง Error message */}
                {error && (
                    <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                        {error}
                    </div>
                )}
                {loading && <div className="text-center text-green-600">กำลังโหลด...</div>}

                <form onSubmit={submitHandler}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            อีเมล
                        </label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="email"
                            id="email"
                            placeholder="user@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            รหัสผ่าน
                        </label>
                        <input
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            type="password"
                            id="password"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-green-300"
                        type="submit"
                        disabled={loading}
                    >
                        เข้าสู่ระบบ
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <p className="text-gray-600">
                        ยังไม่มีบัญชี? <Link to="/register" className="text-green-600 hover:text-green-800 font-bold">สมัครสมาชิก</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;