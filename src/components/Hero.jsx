const Hero = () => {
  const handleWhatsApp = () => {
    const message =
      "Halo ZiHoss! Saya tertarik dengan layanan hosting Anda. Bisa tolong berikan informasi lebih lanjut?";
    const whatsappUrl = `https://wa.me/6281513940527?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="home"
      className="pt-16 md:pt-20 section-padding bg-gradient-to-br from-blue-50 to-green-50"
    >
      <div className="container-custom px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-4 md:mb-6">
              Hosting Terbaik untuk
              <span className="text-gradient block sm:inline">
                {" "}
                Website Anda
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              ZiHoss menyediakan layanan hosting berkualitas tinggi dengan
              performa maksimal, uptime 99.9%, dan dukungan 24/7. Wujudkan
              website impian Anda bersama kami!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 md:mb-12">
              <button
                onClick={handleWhatsApp}
                className="btn-primary text-base md:text-lg px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto"
              >
                Mulai Sekarang
              </button>
              <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3 md:py-4 px-6 md:px-8 rounded-lg transition-all duration-300 w-full sm:w-auto">
                Lihat Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-6 md:pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">
                  99.9%
                </div>
                <div className="text-sm md:text-base text-gray-600">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-secondary">
                  24/7
                </div>
                <div className="text-sm md:text-base text-gray-600">
                  Support
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-accent">
                  1000+
                </div>
                <div className="text-sm md:text-base text-gray-600">
                  Clients
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="animate-slide-up mt-8 lg:mt-0">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 md:p-8 shadow-2xl">
                <div className="bg-white rounded-lg p-4 md:p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 md:h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 md:h-4 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-3 md:h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                    <div className="bg-primary/10 rounded-lg p-3 md:p-4">
                      <div className="text-center text-primary font-semibold text-sm md:text-base flex items-center justify-center space-x-2">
                        <svg
                          className="w-4 h-4 md:w-5 md:h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>Website Anda Online!</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 md:-top-4 -right-2 md:-right-4 w-12 h-12 md:w-20 md:h-20 bg-accent rounded-full flex items-center justify-center animate-bounce-slow">
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 2.05v2.02c4.39.54 7.5 4.53 6.96 8.92A8 8 0 0 1 12 20c-4.42 0-8-3.58-8-8 0-1.57.46-3.03 1.24-4.26L6.7 6.29a10 10 0 1 0 6.3-4.24z" />
                </svg>
              </div>
              <div
                className="absolute -bottom-2 md:-bottom-4 -left-2 md:-left-4 w-10 h-10 md:w-16 md:h-16 bg-secondary rounded-full flex items-center justify-center animate-bounce-slow"
                style={{ animationDelay: "1s" }}
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
