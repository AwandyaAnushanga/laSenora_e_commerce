import { Link, Outlet } from 'react-router-dom';
import { FaBox, FaUsers, FaChartBar, FaClipboardList } from 'react-icons/fa';

const AdminDashboard = () => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-primary font-serif">AdminPanel</h2>
                </div>
                <nav className="mt-6">
                    <Link to="/admin" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary">
                        <FaChartBar className="mr-3" /> Dashboard
                    </Link>
                    <Link to="/admin/products" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary">
                        <FaBox className="mr-3" /> Products
                    </Link>
                    <Link to="/admin/orders" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary">
                        <FaClipboardList className="mr-3" /> Orders
                    </Link>
                    <Link to="/admin/users" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-primary">
                        <FaUsers className="mr-3" /> Users
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Overview</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-600">Admin User</span>
                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                    </div>
                </header>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-gray-500 text-sm font-semibold uppercase">Total Sales</h3>
                        <p className="text-2xl font-bold text-primary mt-2">$24,500</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-gray-500 text-sm font-semibold uppercase">Orders</h3>
                        <p className="text-2xl font-bold text-primary mt-2">156</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-gray-500 text-sm font-semibold uppercase">Products</h3>
                        <p className="text-2xl font-bold text-primary mt-2">48</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-gray-500 text-sm font-semibold uppercase">Customers</h3>
                        <p className="text-2xl font-bold text-primary mt-2">320</p>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6 h-96">
                    <h3 className="font-bold mb-4">Sales Analytics</h3>
                    <div className="flex items-center justify-center h-full text-gray-400">
                        [Chart Placeholder]
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
