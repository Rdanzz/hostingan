const Pricing = () => {
  const handleWhatsApp = (plan, price) => {
    const message = `Halo ZiHoss! Saya tertarik dengan paket ${plan} seharga ${price}/bulan. Bisa tolong berikan informasi lebih lanjut dan cara pembayarannya?`;
    const whatsappUrl = `https://wa.me/6281513940527?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const plans = [
    {
      name: "Basic Plan",
      price: "140,000",
      popular: false,
      features: [
        "5GB SSD Storage",
        "Unlimited Bandwidth",
        "1 Domain Gratis",
        "SSL Certificate",
        "Email Support",
        "cPanel Control Panel",
        "99.9% Uptime",
        "Daily Backup",
      ],
    },
    {
      name: "Premium Plan",
      price: "200,000",
      popular: true,
      features: [
        "15GB SSD Storage",
        "Unlimited Bandwidth",
        "3 Domain Gratis",
        "SSL Certificate",
        "Priority Support 24/7",
        "cPanel + Softaculous",
        "99.9% Uptime",
        "Daily Backup",
        "CDN Gratis",
        "Website Builder",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="section-padding bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container-custom px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
            Pilih Paket <span className="text-gradient">Terbaik</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Dapatkan hosting berkualitas dengan harga terjangkau. Semua paket
            sudah termasuk fitur premium!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card-hover relative bg-white rounded-2xl p-6 md:p-8 shadow-xl border-2 ${
                plan.popular
                  ? "border-primary ring-4 ring-primary/20 md:scale-105"
                  : "border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold flex items-center space-x-1">
                    <svg
                      className="w-3 h-3 md:w-4 md:h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span>Most Popular</span>
                  </span>
                </div>
              )}

              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">
                  {plan.name}
                </h3>
                <div className="mb-3 md:mb-4">
                  <span className="text-3xl md:text-5xl font-bold text-gray-800">
                    Rp {plan.price}
                  </span>
                  <span className="text-gray-600 text-sm md:text-base">
                    /bulan
                  </span>
                </div>
                <p className="text-sm md:text-base text-gray-600">
                  Perfect untuk website personal & bisnis kecil
                </p>
              </div>

              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-4 h-4 md:w-5 md:h-5 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-2 h-2 md:w-3 md:h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </div>
                    <span className="text-sm md:text-base text-gray-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleWhatsApp(plan.name, `Rp ${plan.price}`)}
                className={`w-full py-3 md:py-4 px-6 rounded-lg font-semibold transition-all duration-300 text-sm md:text-base ${
                  plan.popular
                    ? "btn-primary"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                Pilih Paket Ini
              </button>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-8 md:mt-12">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 md:px-6 py-3 shadow-lg">
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-accent"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <span className="font-semibold text-gray-800 text-sm md:text-base">
              30 Hari Garansi Uang Kembali
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
