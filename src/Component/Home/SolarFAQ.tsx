import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How much can I save by installing solar panels?",
    answer:
      "Most homeowners save 70%–90% on electricity bills. Savings depend on system size, location, and electricity consumption. With government subsidy, payback is typically 3–5 years.",
  },
  {
    question: "What government subsidies are available for solar?",
    answer:
      "Under PM Surya Ghar Yojana, residential users can get up to 40% subsidy on rooftop solar systems. Our team handles complete documentation and approval process.",
  },
  {
    question: "How long do solar panels last?",
    answer:
      "High-quality solar panels come with 25-year performance warranty. Most systems continue generating power efficiently even after 25 years.",
  },
  {
    question: "What maintenance is required?",
    answer:
      "Solar systems require minimal maintenance. Occasional cleaning and annual inspection ensure optimal performance and long-term efficiency.",
  },
  {
    question: "Can solar power run my entire home?",
    answer:
      "Yes. A properly designed solar system can offset 100% of your household electricity consumption depending on roof space and usage.",
  },
];

export default function PremiumSolarFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-7 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">

        {/* LEFT SIDE CONTENT */}
        <div className="lg:sticky lg:top-32">
          <h4 className="uppercase tracking-[0.4em] text-sm text-gray-400 font-semibold mb-6">
            FAQ
          </h4>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Everything You Need
            <br />
            To Know About Solar
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-md">
            Clear answers. Transparent guidance. Complete confidence.
            Transition to clean energy without confusion.
          </p>

          <div className="mt-10 h-1 w-20 bg-[#f6b643] rounded-full" />
        </div>

        {/* RIGHT SIDE FAQ */}
        <div className="space-y-6">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                className={`border-b pb-6 transition-all duration-500 ${
                  isActive ? "border-black" : "border-gray-200"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setActiveIndex(isActive ? null : index)
                  }
                  className="w-full flex justify-between items-start text-left"
                >
                  <span
                    className={`text-lg md:text-xl font-semibold transition ${
                      isActive
                        ? "text-black"
                        : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isActive ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-6"
                  >
                    <Plus size={22} />
                  </motion.div>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 text-gray-600 text-lg leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
