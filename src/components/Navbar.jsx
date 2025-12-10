const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container-custom px-4">
        <div className="flex justify-between items-center py-3 md:py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 md:w-5 md:h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl md:text-2xl font-bold text-gray-800">
              ZiHoss
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#features"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Contact
            </a>
            <button className="btn-primary text-sm px-4 py-2">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              className="text-gray-700 hover:text-primary focus:outline-none p-2"
              onClick={() => {
                const menu = document.getElementById("mobile-menu");
                menu.classList.toggle("hidden");
              }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>

            {/* Mobile Menu */}
            <div
              id="mobile-menu"
              className="absolute top-full left-0 w-full bg-white shadow-lg lg:hidden hidden border-t"
            >
              <div className="px-4 py-4 space-y-3">
                <a
                  href="#home"
                  className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                >
                  Home
                </a>
                <a
                  href="#features"
                  className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                >
                  FAQ
                </a>
                <a
                  href="#contact"
                  className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                >
                  Contact
                </a>
                <button className="w-full mt-4 btn-primary">Get Started</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
