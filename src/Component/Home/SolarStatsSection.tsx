import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import { Zap, Leaf, Home, ShieldCheck } from "lucide-react";

/* 🔢 Advanced Counter */
function Counter({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 80, damping: 18 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

  useEffect(() => {
    if (isInView) spring.set(value);
  }, [isInView, value, spring]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function SolarStatsSection() {
  // Track which card is hovered to change background
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const stats = [
    {
      icon: <Home className="w-7 h-7" />,
      value: 850,
      suffix: "+",
      label: "Rooftops Solarized",
      description: "Residential & commercial installs.",
      color: "text-orange-500",
      bg: "bg-orange-50",
      hoverBg: "bg-orange-100/30", // Subtle section background change
      glow: "from-orange-400 to-orange-200",
    },
    {
      icon: <Zap className="w-7 h-7" />,
      value: 42,
      suffix: " MW",
      label: "Installed Capacity",
      description: "Powering the future of Maharashtra.",
      color: "text-yellow-500",
      bg: "bg-yellow-50",
      hoverBg: "bg-yellow-100/30",
      glow: "from-yellow-400 to-yellow-200",
    },
    {
      icon: <Leaf className="w-7 h-7" />,
      value: 1200,
      suffix: " Tons",
      label: "CO2 Offset Annually",
      description: "Equivalent to planting 20k trees.",
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      hoverBg: "bg-emerald-100/30",
      glow: "from-emerald-400 to-emerald-200",
    },
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      value: 100,
      suffix: "%",
      label: "Electricity Savings",
      description: "Average reduction in monthly bills.",
      color: "text-blue-500",
      bg: "bg-blue-50",
      hoverBg: "bg-blue-100/30",
      glow: "from-blue-400 to-blue-200",
    },
  ];

  return (
    <section className="relative py-14 bg-white transition-colors duration-700 overflow-hidden">
      
      {/* 🌈 Dynamic Background Color Overlay */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 ${stats[hoveredIndex].hoverBg} transition-colors duration-700`}
          />
        )}
      </AnimatePresence>

      {/* Floating Animated Orbs */}
      <motion.div
        animate={{ 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          rotate: 360 
        }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute top-0 right-0 w-96 h-96 bg-yellow-100/50 rounded-full blur-[120px] z-0"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter"
          >
            Measurable <span className="bg-linear-to-r from-blue-800 to-blue-900 text-transparent bg-clip-text">Impact</span>
          </motion.h2>
           <motion.p

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            transition={{ delay: 0.2 }}

            viewport={{ once: true }}

            className="mt-6 text-slate-500 max-w-4xl mx-auto text-lg"

          >

            Engineering financial freedom and environmental impact through

            precision solar technology.

          </motion.p>
        </div>

        <motion.div
          style={{ y: yParallax }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/60 transition-all duration-500 overflow-hidden cursor-default"
            >
              {/* Card Background Color Change on Hover */}
              <div 
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${stat.bg} -z-10`} 
              />

              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl ${stat.bg} ${stat.color} mb-8 group-hover:bg-white group-hover:shadow-lg transition-all duration-300`}>
                {stat.icon}
              </div>

              {/* Number */}
              <div className="relative">
                <div className={`absolute -inset-4 bg-linear-to-r ${stat.glow} blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                <h3 className="relative text-5xl font-black text-slate-900 flex items-baseline gap-1">
                  <Counter value={stat.value} />
                  <span className={`text-xl font-bold ${stat.color}`}>{stat.suffix}</span>
                </h3>
              </div>

              <p className="mt-4 font-bold text-slate-900 text-lg leading-tight uppercase tracking-wide">
                {stat.label}
              </p>

              <p className="mt-2 text-slate-500 text-sm font-medium">
                {stat.description}
              </p>

              {/* Interactive Progress Bar (Aesthetic) */}
              <div className="mt-6 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "40%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 1 }}
                  className={`h-full bg-linear-to-r ${stat.glow}`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}