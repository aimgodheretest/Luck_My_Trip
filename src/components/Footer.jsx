import React from "react";

const Footer = () => {
  return (
    <footer className="py-8 bg-white w-full">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-xl text-black">
          {/* First column - Logo */}
          <div className="flex justify-center md:justify-start mb-4 md:mb-0">
            <img
              src="./src/assets/luckmytrip-logo.png"
              alt="Luckmytrip Logo"
              className="w-42 h-auto object-contain"
            />
          </div>

          {/* Second column - Main nav */}
          <div>
            <ul className="space-y-2">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">How to Play</a>
              </li>
              <li>
                <a href="#">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Third column - Legal links */}
          <div>
            <ul className="space-y-2">
              <li>
                <a href="#">Terms and Conditions</a>
              </li>
              <li>
                <a href="#">Support</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Fourth column - Get in touch / Contact */}
          <div className="mb-8">
            <div className="mb-2">
              <p className="font-semibold">Get in touch</p>
              <div className="flex items-center space-x-2">
                <p className="text-xs">Have questions?</p>
                <a
                  href="https://wa.me/YOUR_PHONE_NUMBER?text=Hello%20from%20your%20website"
                  className="text-gray-700 text-xs flex items-center gap-1"
                >
                  Chat with us
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-whatsapp"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="mb-2">
              <p className="text-xs">Call us:</p>
              <a href="tel:+97112345678" className="text-gray-700 text-xs">
                +971 1 234 5678
              </a>
            </div>

            <div className="mb-2">
              <p className="text-xs">Email us:</p>
              <a
                href="mailto:support@luckmytrip.com"
                className="text-gray-700 text-xs"
              >
                support@luckmytrip.com
              </a>
            </div>
          </div>

          {/* Fifth column - Download & Responsible play */}
          <div className="w-64">
            <div className="mb-4">
              <p>Download our App</p>
              {/* App store buttons can be added here */}
            </div>

            <div className="rounded-lg p-4 flex items-center gap-3 bg-white shadow">
              <div className="border-2 border-red-600 text-red-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                18+
              </div>
              <div className="flex flex-col">
                <p className="text-red-600 font-semibold text-lg">Play Right</p>
                <p className="text-red-600 font-semibold text-lg">
                  Play Responsibly
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-sm text-gray-600 text-center mt-6">
          * You must be 18 years or older to register and use this platform.
          Individuals from restricted jurisdictions are not permitted to
          register or use this platform.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
