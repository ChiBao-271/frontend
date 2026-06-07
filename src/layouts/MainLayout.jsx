import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MainLayout = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex flex-col min-h-screen font-sans bg-slate-50">
            <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

                    <Link to="/" className="text-3xl font-extrabold tracking-tight flex items-center gap-1">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400">3TL</span>
                        <span className="text-slate-800">Booking</span>
                        <span className="text-teal-500 text-4xl leading-none">.</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
                        <Link to="/" className="text-teal-600 border-b-2 border-teal-500 py-2">Chỗ nghỉ</Link>
                        {/* Đã đổi Chuyến bay thành Dịch vụ */}
                        <Link to="/services" className="hover:text-teal-500 transition py-2">Dịch vụ</Link>
                        <Link to="/experiences" className="hover:text-teal-500 transition py-2">Trải nghiệm</Link>
                    </nav>

                    <div className="flex items-center gap-4 text-sm">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 bg-teal-50 px-4 py-2 rounded-full border border-teal-100 text-teal-700">
                                    <span className="w-6 h-6 rounded-full bg-teal-200 flex items-center justify-center font-bold">👤</span>
                                    <span className="font-semibold">{user.name || 'Bạn'}</span>
                                </div>
                                <button onClick={logout} className="text-slate-500 hover:text-rose-500 font-medium transition">Đăng xuất</button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-slate-600 font-semibold hover:text-teal-600 transition px-2">Đăng nhập</Link>
                                <Link to="/register" className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold px-6 py-2.5 rounded-full shadow-md shadow-teal-200 hover:shadow-lg hover:scale-105 transition-all">Đăng ký</Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-grow"><Outlet /></main>

            <footer className="bg-slate-900 text-slate-400 py-12 mt-16 rounded-t-[3rem] mx-2 md:mx-6">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">3TL<span className="font-normal text-teal-400">Booking</span>.</h2>
                    <p className="text-sm mb-6">Trải nghiệm lưu trú tuyệt vời với phong cách đẳng cấp.</p>
                    <div className="flex justify-center gap-6 text-sm mb-8">
                        <a href="#" className="hover:text-teal-400 transition">Về chúng tôi</a>
                        <a href="#" className="hover:text-teal-400 transition">Chính sách bảo mật</a>
                        <a href="#" className="hover:text-teal-400 transition">Hỗ trợ khách hàng 24/7</a>
                    </div>
                    <p className="text-xs border-t border-slate-700 pt-6">&copy; {new Date().getFullYear()} 3TLBooking. Bảo lưu mọi quyền.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;