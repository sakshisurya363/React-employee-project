


import { Link } from 'react-router-dom';
import Footer from './Footer';

function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-300 to-blue-500 flex flex-col">
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-6 py-4 bg-white/80 shadow-md backdrop-blur-md">
        <div className="text-2xl font-bold text-blue-700 tracking-wide">Employee Management</div>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 rounded-md text-blue-700 hover:bg-blue-100 font-medium transition">Login</Link>
          <Link to="/register" className="px-4 py-2 rounded-md bg-blue-700 text-white hover:bg-blue-800 font-medium transition">Register</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <div className="bg-white/80 rounded-2xl shadow-xl p-8 max-w-xl w-full mt-12 mb-8">
          <h2 className="text-3xl md:text-3xl font-extrabold text-blue-800 mb-4">Welcome to Employee Management System</h2>
          <p className="text-lg md:text-xl text-blue-900 mb-6">
            Effortlessly manage your organization's employees, track user profiles, and streamline HR operations with our intuitive and secure platform.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-4">
            <Link to="/login" className="px-6 py-3 rounded-lg bg-blue-700 text-white font-semibold hover:bg-blue-800 transition">Login</Link>
            <Link to="/register" className="px-6 py-3 rounded-lg border border-blue-700 text-blue-700 font-semibold hover:bg-blue-100 transition">Register</Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Welcome;
