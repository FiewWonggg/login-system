const AdminHeader = () => {
    return (
        <div className="w-full bg-gray-800 text-white p-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
            <button className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
                Logout
            </button>
        </div>
    );
};

export default AdminHeader;
