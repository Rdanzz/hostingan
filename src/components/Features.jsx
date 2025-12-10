const Features = () => {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M13 2.05v2.02c4.39.54 7.5 4.53 6.96 8.92A8 8 0 0 1 12 20c-4.42 0-8-3.58-8-8 0-1.57.46-3.03 1.24-4.26L6.7 6.29a10 10 0 1 0 6.3-4.24z" />
        </svg>
      ),
      title: "Performa Super Cepat",
      description:
        "Server dengan teknologi SSD NVMe dan CDN global untuk loading website yang lightning fast",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
        </svg>
      ),
      title: "Keamanan Terjamin",
      description:
        "SSL gratis, firewall canggih, dan backup otomatis harian untuk melindungi data Anda",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z" />
        </svg>
      ),
      title: "Support 24/7",
      description:
        "Tim teknis berpengalaman siap membantu Anda kapan saja melalui live chat dan WhatsApp",
    },
    {
      icon: (
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
        </svg>
      ),
      title: "Mudah Dikembangkan",
      description:
        "Skalabilitas tinggi dengan upgrade mudah sesuai pertumbuhan website Anda",
    },
  ];

  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-custom px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6">
            Mengapa Memilih <span className="text-gradient">ZiHoss?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Kami menyediakan solusi hosting terlengkap dengan teknologi terdepan
            untuk memastikan website Anda selalu optimal
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-hover bg-white rounded-xl p-6 md:p-8 shadow-lg border border-gray-100 text-center group"
            >
              <div className="text-primary mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 md:p-8">
          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                99.9%
              </div>
              <div className="text-gray-700 font-semibold text-sm md:text-base">
                Uptime Guarantee
              </div>
              <div className="text-gray-600 text-xs md:text-sm mt-1">
                Server selalu online
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-secondary mb-2">
                30 Hari
              </div>
              <div className="text-gray-700 font-semibold text-sm md:text-base">
                Money Back
              </div>
              <div className="text-gray-600 text-xs md:text-sm mt-1">
                Garansi uang kembali
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-accent mb-2">
                Gratis
              </div>
              <div className="text-gray-700 font-semibold text-sm md:text-base">
                Domain & SSL
              </div>
              <div className="text-gray-600 text-xs md:text-sm mt-1">
                Untuk paket tahunan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
