import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; // 💡 ลบ useNavigate ออก
import AdminSidebar from '../../components/AdminSidebar';
import { FaEdit, FaTrash, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

// 💡 Mockup Type: ใช้สำหรับแสดงรายการผู้ใช้
interface IUser {
    _id: string;
    name: string;
    email: string;
    isAdmin: boolean;
    createdAt: string;
}

// 💡 Mockup Service: จำลองการดึงข้อมูลผู้ใช้ทั้งหมด
const fetchAllUsers = async (): Promise<IUser[]> => {
    // ** ในความเป็นจริง: ใช้ axios.get('/api/admin/users') **
    await new Promise(resolve => setTimeout(resolve, 500));

    return [
        {
            _id: 'u100',
            name: 'แอดมินระบบหลัก',
            email: 'admin@example.com',
            isAdmin: true,
            createdAt: '2024-01-01T10:00:00Z',
        },
        {
            _id: 'u101',
            name: 'สุรศักดิ์',
            email: 'surasak@user.com',
            isAdmin: false,
            createdAt: '2024-05-15T12:30:00Z',
        },
        {
            _id: 'u102',
            name: 'ชลิดา',
            email: 'chalida@user.com',
            isAdmin: false,
            createdAt: '2024-06-20T15:00:00Z',
        },
    ];
};

const UsersPage: React.FC = () => {
    // const navigate = useNavigate(); // 💡 ลบการประกาศที่ไม่ได้ใช้ออก
    const [users, setUsers] = useState<IUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [processingId, setProcessingId] = useState<string | null>(null);

    // 💡 1. ดึงรายการผู้ใช้
    const loadUsers = async () => {
        try {
            setLoading(true);
            const data = await fetchAllUsers();
            setUsers(data);
            setLoading(false);
        } catch (err) {
            setError('ไม่สามารถดึงรายการผู้ใช้ได้');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // 💡 2. Handler: เปลี่ยนสถานะ Admin
    const toggleAdminStatusHandler = async (id: string, currentStatus: boolean) => {
        const newStatus = !currentStatus;
        if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการเปลี่ยนสถานะ Admin ของผู้ใช้ ID: ${id} เป็น ${newStatus ? 'Admin' : 'User'}?`)) {
            try {
                setProcessingId(id);

                // ** ในความเป็นจริง: ใช้ axios.put(`/api/admin/users/${id}`, { isAdmin: newStatus }) **
                await new Promise(resolve => setTimeout(resolve, 800));

                // อัปเดตสถานะใน State
                setUsers(currentUsers =>
                    currentUsers.map(user =>
                        user._id === id ? { ...user, isAdmin: newStatus } : user
                    )
                );
                setProcessingId(null);
                alert(`อัปเดตสถานะ Admin สำหรับผู้ใช้ ID: ${id} สำเร็จ!`);

            } catch (err) {
                alert('เกิดข้อผิดพลาดในการอัปเดตสถานะ Admin');
                setProcessingId(null);
            }
        }
    };

    // 💡 3. Handler: ลบผู้ใช้
    const deleteUserHandler = async (id: string) => {
        if (window.confirm(`คำเตือน! คุณแน่ใจหรือไม่ว่าต้องการลบผู้ใช้ ID: ${id} ออกจากระบบอย่างถาวร?`)) {
            try {
                setProcessingId(id);

                // ** ในความเป็นจริง: ใช้ axios.delete(`/api/admin/users/${id}`) **
                await new Promise(resolve => setTimeout(resolve, 800));

                // ลบผู้ใช้ออกจาก State
                setUsers(currentUsers => currentUsers.filter(user => user._id !== id));

                setProcessingId(null);
                alert(`ลบผู้ใช้ ID: ${id} สำเร็จ!`);

            } catch (err) {
                alert('เกิดข้อผิดพลาดในการลบผู้ใช้');
                setProcessingId(null);
            }
        }
    };


    const renderContent = () => {
        if (loading) {
            return <div className="text-center p-10 text-xl text-green-600">กำลังโหลดรายชื่อผู้ใช้...</div>;
        }

        if (error) {
            return <div className="text-center p-10 text-xl text-red-600">Error: {error}</div>;
        }

        if (users.length === 0) {
            return <div className="text-center p-10 text-xl text-gray-500">ไม่พบผู้ใช้ในระบบ</div>;
        }

        return (
            <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-2xl border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ชื่อ</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">อีเมล</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">สถานะ Admin</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">วันที่สมัคร</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">การดำเนินการ</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-green-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user._id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>

                                {/* สถานะ Admin */}
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    {user.isAdmin ? (
                                        <FaCheckCircle className="text-green-500 mx-auto text-lg" title="เป็น Admin" />
                                    ) : (
                                        <FaTimesCircle className="text-red-500 mx-auto text-lg" title="ผู้ใช้ทั่วไป" />
                                    )}
                                </td>

                                {/* วันที่สมัคร */}
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(user.createdAt).toLocaleDateString('th-TH')}
                                </td>

                                {/* การดำเนินการ */}
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">

                                    {/* 1. ปุ่มเปลี่ยนสถานะ Admin */}
                                    <button
                                        onClick={() => toggleAdminStatusHandler(user._id, user.isAdmin)}
                                        disabled={processingId === user._id}
                                        className={`p-1.5 rounded-full hover:bg-yellow-50 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${user.isAdmin ? 'text-yellow-600' : 'text-green-600'}`}
                                        title={user.isAdmin ? 'ลบสถานะ Admin' : 'ให้สถานะ Admin'}
                                    >
                                        {processingId === user._id ? '...' : <FaEdit />}
                                    </button>

                                    {/* 2. ปุ่มลบผู้ใช้ (ไม่สามารถลบตัวเองได้) */}
                                    {/* ใน Production ต้องตรวจสอบว่า user.id ไม่ใช่ id ของ Admin ที่ล็อกอินอยู่ */}
                                    {user._id !== 'u100' && (
                                        <button
                                            onClick={() => deleteUserHandler(user._id)}
                                            disabled={processingId === user._id}
                                            className={`text-red-600 hover:text-red-900 p-1.5 rounded-full hover:bg-red-50 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed`}
                                            title="ลบผู้ใช้"
                                        >
                                            {processingId === user._id ? '...' : <FaTrash />}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* 1. Sidebar */}
            <AdminSidebar />

            {/* 2. Main Content */}
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
                    จัดการผู้ใช้ทั้งหมด
                </h1>

                {renderContent()}
            </div>
        </div>
    );
};

export default UsersPage;