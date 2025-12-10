import { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Apa yang membedakan ZiHoss dengan hosting lainnya?",
      answer:
        "ZiHoss menggunakan teknologi SSD NVMe terbaru, server di Indonesia untuk akses lebih cepat, dan tim support lokal yang memahami kebutuhan website Indonesia. Kami juga memberikan garansi uptime 99.9% dan backup harian otomatis.",
    },
    {
      question: "Apakah ada biaya setup atau biaya tersembunyi?",
      answer:
        "Tidak ada biaya setup atau biaya tersembunyi. Harga yang tertera sudah termasuk semua fitur yang disebutkan. Anda hanya perlu membayar sesuai paket yang dipilih.",
    },
    {
      question: "Bagaimana cara migrasi website dari hosting lama?",
      answer:
        "Tim teknis kami akan membantu proses migrasi website Anda secara GRATIS. Kami akan memastikan website Anda berpindah tanpa downtime dan semua data tetap aman.",
    },
    {
      question: "Apakah bisa upgrade atau downgrade paket?",
      answer:
        "Ya, Anda bisa upgrade atau downgrade paket kapan saja. Untuk upgrade, Anda hanya perlu membayar selisih harga. Untuk downgrade, sisa pembayaran akan dikreditkan ke akun Anda.",
    },
    {
      question: "Bagaimana sistem backup dan restore?",
      answer:
        "Kami melakukan backup otomatis setiap hari dan menyimpannya selama 30 hari. Anda juga bisa melakukan backup manual melalui cPanel. Proses restore bisa dilakukan dengan mudah melalui panel kontrol.",
    },
    {
      question: "Apakah support tersedia dalam bahasa Indonesia?",
      answer:
        "Ya, tim support kami adalah orang Indonesia yang siap membantu Anda dalam bahasa Indonesia melalui live chat, WhatsApp, dan email 24/7.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Pertanyaan <span className="text-gradient">Umum</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Temukan jawaban untuk pertanyaan yang sering ditanyakan tentang
            layanan hosting kami
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="font-semibold text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Masih ada pertanyaan lain?
            </h3>
            <p className="text-gray-600 mb-6">
              Tim support kami siap membantu Anda 24/7 melalui WhatsApp
            </p>
            <button
              onClick={() => {
                const message =
                  "Halo ZiHoss! Saya memiliki pertanyaan tentang layanan hosting Anda.";
                const whatsappUrl = `https://wa.me/6281513940527?text=${encodeURIComponent(
                  message
                )}`;
                window.open(whatsappUrl, "_blank");
              }}
              className="btn-secondary"
            >
              💬 Hubungi Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
