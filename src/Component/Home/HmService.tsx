import { motion } from "framer-motion";
import { Factory, Landmark, TreePine, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const services = [
  {
    title: "Commercial",
    subtitle: "Rooftop & On-Grid",
    description:
      "Smart rooftop systems engineered to reduce operational costs while delivering high-performance sustainable energy output.",
    image:
      "https://be-cis.com/wp-content/uploads/2024/04/nuno-marques-0GbrjL3vZF4-unsplash-scaled.jpg",
    icon: Landmark,
    stat: "Up to 40% Savings",
  },
  {
    title: "Industrial",
    subtitle: "Large Scale Plants",
    description:
      "High-capacity solar power systems designed for factories and heavy-load manufacturing infrastructure.",
    image:
      "https://www.jakson.com/wp-content/uploads/2025/03/Choosing-the-Right-Solar-Solutions-for-Your-Commercial-Needs.jpg",
    icon: Factory,
    stat: "MW Scale Projects",
  },
  {
    title: "Solar Park",
    subtitle: "Utility Scale Parks",
    description:
      "Utility-scale solar parks built for long-term grid stability and maximum renewable output.",
    image:
      "https://d382rz2cea0pah.cloudfront.net/wp-content/uploads/2020/12/Solar-Park-Developer-Asked-Not-to-Stop-Generators-from-Feeding-Excess-Energy-to-the-Grid-.jpg",
    icon: TreePine,
    stat: "Eco-Grade Infra",
  },
];

export default function SolarServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-14 px-6 lg:px-0 bg-[#ffffff]  overflow-hidden">

      {/* Animated Background Glow */}
      <div className="absolute -top-32 -left-32 w-125 h-125 bg-[#1854a1]/20 blur-[140px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-[#f6b643]/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tight">
            POWERING THE <span className="text-[#f6b643]">FETCHER</span>
          </h2>
          <p className="text-slate-950 mt-6 text-xl max-w-3xl mx-auto">
            Advanced solar infrastructure solutions tailored for commercial,
            industrial and utility-scale execution.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8 text-white">

          {services.map((service, index) => (
            <motion.div
              key={index}
              onMouseEnter={() => setActive(index)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group relative rounded-[2.5rem] overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <motion.img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover"
                animate={{
                  scale: active === index ? 1.1 : 1,
                }}
                transition={{ duration: 0.8 }}
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                active === index
                  ? "bg-linear-to-t from-black via-black/50 to-transparent"
                  : "bg-black/70"
              }`} />

              {/* Animated Border Glow */}
              {active === index && (
                <motion.div
                  layoutId="borderGlow"
                  className="absolute inset-0 rounded-[2.5rem] border-2 border-[#f6b643]"
                />
              )}

              {/* Content */}
              <div className="relative p-10 h-125 flex flex-col justify-between">

                {/* Icon + Badge */}
                <div className="flex justify-between items-start">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                    <service.icon className="w-8 h-8 text-blue-800" />
                  </div>

                  {active === index && (
                    <motion.span
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-[#1854a1] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                      {service.stat}
                    </motion.span>
                  )}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-4xl font-black mb-3">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 mb-6">
                    {service.subtitle}
                  </p>

                  {active === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <p className="text-white mb-8 leading-relaxed">
                        {service.description}
                      </p>

                      <button className="flex items-center gap-3 bg-[#f6b643] text-[#0f172a] px-6 py-3 rounded-xl font-bold hover:gap-5 transition-all">
                        Explore Solution
                        <ArrowUpRight className="transition-transform group-hover:rotate-45" />
                      </button>
                    </motion.div>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
