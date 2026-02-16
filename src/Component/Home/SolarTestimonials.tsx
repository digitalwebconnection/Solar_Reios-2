import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Homeowner – Nagpur",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Switching to solar was the best financial decision we made. Our electricity bill dropped by 85% and the installation was professional.",
  },
  {
    name: "Anita Verma",
    role: "Business Owner – Pune",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The team handled everything from subsidy documentation to installation. Our commercial solar system is performing beyond expectations.",
  },
  {
    name: "Vikram Mehra",
    role: "Industrialist – Thane",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    review:
      "For our factory, high-efficiency panels were the only choice. The project was delivered on time and ROI looks incredible.",
  },
];

export default function SolarTestimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextStep = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(nextStep, 5000);
    return () => clearInterval(timer);
  }, [nextStep]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Header */}
        <div className="mb-16">
          <h2 className="text-sm uppercase tracking-[0.4em] text-gray-400 font-semibold">
            Testimonials
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            Trusted by Solar Customers
          </h3>
        </div>

        {/* Slider */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-gray-100"
            >
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    fill="#f6b643"
                    stroke="none"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed max-w-3xl mx-auto">
                "{testimonials[index].review}"
              </p>

              {/* Profile */}
              <div className="mt-10 flex flex-col items-center">
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                />
                <h4 className="mt-4 text-lg font-semibold text-gray-900">
                  {testimonials[index].name}
                </h4>
                <p className="text-sm text-gray-500">
                  {testimonials[index].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-10">
            <button
              onClick={prevStep}
              className="p-3 rounded-full border border-gray-200 hover:bg-gray-100 transition"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={nextStep}
              className="p-3 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
