import React, { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register form state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      alert("Please enter both email and password.");
      return;
    }
    alert(`Logged in as: ${loginEmail}`);
    setIsLoginOpen(false);
    setLoginEmail("");
    setLoginPassword("");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Registered successfully:\nName: ${regName}\nEmail: ${regEmail}`);
    setIsRegisterOpen(false);
    setRegName("");
    setRegEmail("");
    setRegPassword("");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full p-4 ">
        <div className="container mx-auto flex items-center justify-between uppercase">
          {/* Logo */}
          <div className="text-xl font-bold">
            <img
              src="../src/assets/luckmytrip-logo.png"
              alt="LuckMyTrip"
              className="w-32 h-full object-cover"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-12 font-semibold">
            <li>
              <a className="text-red-600 hover:text-blue-600" href="index.html">
                Home
              </a>
            </li>
            <li>
              <a href="explore.html" className="hover:text-blue-600">
                Explore
              </a>
            </li>
            <li>
              <a href="ticket.html" className="hover:text-blue-600">
                Tickets
              </a>
            </li>
            <li>
              <a href="contactUs.html" className="hover:text-blue-600">
                Contact
              </a>
            </li>
          </ul>

          {/* Right side */}
          <div className="hidden md:flex space-x-4 font-semibold items-center">
            {/* Search Icon */}
            <button>
              <svg
                className="w-6 h-6 text-gray-800"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
            </button>

            {/* Login Button */}
            <button onClick={() => setIsLoginOpen(true)}>Login</button>

            {/* Register Link */}
            <button
              onClick={() => setIsRegisterOpen(true)}
              className="text-blue-600 hover:underline text-lg font-semibold"
            >
              Register
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex items-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 font-semibold bg-gray-100 p-4 rounded-lg">
            <a href="index.html" className="block hover:text-blue-600">
              Home
            </a>
            <a href="explore.html" className="block hover:text-blue-600">
              Explore
            </a>
            <a href="ticket.html" className="block hover:text-blue-600">
              Tickets
            </a>
            <a href="contactUs.html" className="block hover:text-blue-600">
              Contact
            </a>
            <button
              onClick={() => {
                setIsLoginOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsRegisterOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left text-blue-600"
            >
              Register
            </button>
          </div>
        )}
      </nav>

      {/* Overlay for modals */}
      {(isLoginOpen || isRegisterOpen) && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => {
            setIsLoginOpen(false);
            setIsRegisterOpen(false);
          }}
        />
      )}

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Welcome Back
            </h2>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
              </div>
              <div className="relative">
                <label className="block text-gray-700 mb-1">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-sm text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
              >
                Login
              </button>
            </form>
            <button
              onClick={() => setIsLoginOpen(false)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-700 w-full text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {isRegisterOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Create an Account
            </h2>
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
              >
                Register
              </button>
            </form>
            <button
              onClick={() => setIsRegisterOpen(false)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-700 w-full text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
