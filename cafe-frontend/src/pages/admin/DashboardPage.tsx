import type { ReactElement, HTMLAttributes } from 'react'; 
import AdminSidebar from '../../components/AdminSidebar';
import { FaUsers, FaShoppingCart, FaDollarSign, FaBoxOpen } from 'react-icons/fa';
import React, { useState, useEffect } from 'react';

// 💡 Mockup Service สำหรับดึงสถิติ
interface IDashboardStats {
    usersCount: number;
    productsCount: number;
    ordersCount: number;
    totalSales: number;
}

const fetchDashboardStats = async (): Promise<IDashboardStats> => {
    // ** ในความเป็นจริง: ใช้ axios.get('/api/admin/dashboard/stats') **
    await new Promise(resolve => setTimeout(resolve, 500)); 
    
    return {
        usersCount: 150,
        productsCount: 45,
        ordersCount: 212,
        totalSales: 875420.50,
    };
};

// 💡 Card Component สำหรับแสดงสถิติ
interface StatCardProps {
    // ใช้ ReactElement และ HTMLAttributes ที่นำเข้าแบบ Type-only แล้ว
    icon: ReactElement<HTMLAttributes<HTMLElement>>; 
    title: string;
    value: string | number;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, color }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg border-l-4 ${color} transform hover:scale-[1.03] transition duration-300`}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-lg text-gray-500">{title}</p>
                <h2 className="text-3xl font-extrabold text-gray-800 mt-1">{value}</h2>
            </div>
            <div className={`p-3 rounded-full ${color.replace('border-l-4', 'bg').replace('4', '1').replace('border-', '')} bg-opacity-80`}>
                {/* TypeScript จะไม่เตือนแล้ว เพราะรู้ว่า icon ยอมรับ className */}
                {React.cloneElement(icon, { className: 'w-8 h-8 text-white' })} 
            </div>
        </div>
    </div>
);


const DashboardPage: React.FC = () => {
    const [stats, setStats] = useState<IDashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getStats = async () => {
            try {
                const data = await fetchDashboardStats();
                setStats(data);
            } catch (err) {
                setError('ไม่สามารถดึงข้อมูลสถิติได้');
            } finally {
                setLoading(false);
            }
        };
        getStats();
    }, []);

    const renderDashboardContent = () => {
        if (loading) {
            return <div className="text-center p-10 text-xl text-green-600">กำลังโหลดสถิติ...</div>;
        }

        if (error) {
            return <div className="text-center p-10 text-xl text-red-600">Error: {error}</div>;
        }
        
        if (!stats) return null;

        return (
            <div className="space-y-8">
                {/* 1. Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard 
                        icon={<FaDollarSign />} 
                        title="ยอดขายรวม" 
                        value={`฿${stats.totalSales.toLocaleString('th-TH', { minimumFractionDigits: 2 })}`}
                        color="border-green-600" 
                    />
                    <StatCard 
                        icon={<FaShoppingCart />} 
                        title="คำสั่งซื้อทั้งหมด" 
                        value={stats.ordersCount.toLocaleString('th-TH')} 
                        color="border-blue-600" 
                    />
                    <StatCard 
                        icon={<FaBoxOpen />} 
                        title="สินค้าทั้งหมด" 
                        value={stats.productsCount.toLocaleString('th-TH')} 
                        color="border-yellow-600" 
                    />
                    <StatCard 
                        icon={<FaUsers />} 
                        title="ผู้ใช้ทั้งหมด" 
                        value={stats.usersCount.toLocaleString('th-TH')} 
                        color="border-purple-600" 
                    />
                </div>
                
                {/* 2. Charts and Recent Data (TODO) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg h-96">
                        <h3 className="text-xl font-bold mb-4">กราฟยอดขายรายเดือน</h3>
                        <p className="text-gray-500">
                            (พื้นที่สำหรับกราฟ เช่น Recharts หรือ Chart.js)
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg h-96">
                        <h3 className="text-xl font-bold mb-4">คำสั่งซื้อล่าสุด</h3>
                        <p className="text-gray-500">
                            (พื้นที่สำหรับแสดงรายการคำสั่งซื้อ 5 รายการล่าสุด)
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* 1. Sidebar */}
            <AdminSidebar />
            
            {/* 2. Main Content */}
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-extrabold mb-8 text-gray-900">
                    ภาพรวมระบบ
                </h1>
                {renderDashboardContent()}
            </div>
        </div>
    );
};

export default DashboardPage;