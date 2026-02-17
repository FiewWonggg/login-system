import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// Import Components หลัก
import Header from "./components/Header";
import Footer from "./components/Footer"; // 💡 นำเข้า Footer

// mport Pages ที่จำเป็นสำหรับลูกค้า
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import PaymentPage from "./pages/PaymentPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";

// Import หน้า Checkout
import ShippingPage from "./pages/ShippingPage";
import PaymentMethodPage from "./pages/PaymentMethodPage";
import PlaceOrderPage from "./pages/PlaceOrderPage";

// Import หน้าฝั่งแอดมิน (สร้างครบแล้ว)
import DashboardPage from "./pages/admin/DashboardPage";
import ProductsPage from "./pages/admin/ProductsPage";
import OrdersPage from "./pages/admin/OrdersPage";
import ProductForm from "./pages/admin/ProductForm";
import UsersPage from "./pages/admin/UsersPage";
import UserForm from "./pages/admin/UserForm";

// Import Component สำหรับป้องกัน Route
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminRoute } from "./components/AdminRoute";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>

          <Header />

          {/* เนื้อหาหลักของหน้า */}
          <main className="min-h-[calc(100vh-100px)]">
            <Routes>

              {/* --------------------------------------------------- */}
              {/* Routes สำหรับลูกค้าทั่วไป (Public) */}
              {/* --------------------------------------------------- */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Routes ที่ต้อง Login (ใช้ ProtectedRoute) */}
              <Route path="/cart" element={<ProtectedRoute element={<CartPage />} />} />
              <Route path="/profile" element={<ProtectedRoute element={<ProfilePage />} />} />

              {/* Route ขั้นตอน Checkout */}
              <Route path="/shipping" element={<ProtectedRoute element={<ShippingPage />} />} />
              <Route path="/paymentmethod" element={<ProtectedRoute element={<PaymentMethodPage />} />} />
              <Route path="/placeorder" element={<ProtectedRoute element={<PlaceOrderPage />} />} />

              {/* Order Details และ Payment (Placeholder) */}
              <Route path="/payment" element={<ProtectedRoute element={<PaymentPage />} />} />
              <Route path="/order/:id" element={<ProtectedRoute element={<OrderDetailsPage />} />} />

              {/* --------------------------------------------------- */}
              {/* Routes สำหรับผู้ดูแลระบบ (ใช้ AdminRoute) */}
              {/* --------------------------------------------------- */}

              <Route path="/admin" element={<AdminRoute />}>
                <Route index element={<DashboardPage />} />
                <Route path="dashboard" element={<DashboardPage />} />

                {/* Products CRUD */}
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/add" element={<ProductForm />} />
                <Route path="products/edit/:id" element={<ProductForm />} />

                {/* Order Management */}
                <Route path="orders" element={<OrdersPage />} />

                {/* User Management */}
                <Route path="users" element={<UsersPage />} />
                <Route path="users/edit/:id" element={<UserForm />} />
              </Route>

              {/* 404 Not Found Page */}
              <Route path="*" element={
                <div className="flex justify-center items-center h-[calc(100vh-64px)] text-2xl text-gray-500 bg-gray-50">
                  404 | ไม่พบหน้านี้ 😭
                </div>
              } />

            </Routes>
          </main>

          <Footer /> {/* 💡 แสดง Footer ที่ด้านล่างสุด */}

        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;