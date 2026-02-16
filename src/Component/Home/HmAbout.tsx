import { motion, useScroll, useTransform } from "framer-motion";
import {  Globe, ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";
import { useRef } from "react";

export default function SolarAboutSection() {
  const containerRef = useRef(null);
  
  // Parallax effect for the background elements
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Execution",
      desc: "Delivering sustainable solar infrastructure across industrial sectors.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Certified EPC Partner",
      desc: "Strict compliance with international engineering excellence standards.",
    },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-6 lg:py-12 px-6 lg:px-0 bg-white overflow-hidden"
    >
      {/* 🌌 Dynamic Animated Background */}
      <motion.div style={{ y: y1 }} className="absolute top-20 right-[-10%] w-150 h-150 bg-blue-50 rounded-full blur-[120px] -z-10 opacity-60" />
      <motion.div style={{ y: y2 }} className="absolute bottom-0 left-[-5%] w-125 h-125 bg-yellow-50 rounded-full blur-[120px] -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* 📸 LEFT SIDE – Advanced Image Composition */}
        <div className="relative order-2 lg:order-1">
          
          {/* Main Image with Reveal Effect */}
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1, ease: "circOut" }}
            viewport={{ once: true }}
            className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] group"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src="https://intersolarsystems.com/wp-content/uploads/2024/03/Solar-Panels-2-1.webp"
              alt="Solar Infrastructure"
              className="w-full h-137.5 object-cover"
            />
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Floating Experience Badge */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute -top-6 -left-6 z-20 bg-[#1854a1] text-white p-6 rounded-3xl shadow-2xl hidden md:block"
          >
            <p className="text-3xl font-black">15+</p>
            <p className="text-xs uppercase tracking-widest font-bold opacity-80">Years of Excellence</p>
          </motion.div>

          {/* Glass Stat Card with Counter-like feel */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -right-6 lg:-right-10 z-30 backdrop-blur-2xl bg-white/80 border border-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-4xl p-8 max-w-70"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="p-2 bg-yellow-400 rounded-lg text-white">
                <TrendingUp size={24} />
              </div>
              <h4 className="font-black text-slate-900 text-2xl tracking-tight">500+ MW</h4>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Successfully commissioned for high-scale industrial frameworks.
            </p>
          </motion.div>

          {/* Background Decorative Frame */}
          <div className="absolute top-10 right-10 w-full h-full border-2 border-slate-100 rounded-[2.5rem] -z-10 translate-x-4 translate-y-4" />
        </div>

        {/* ✍️ RIGHT SIDE – Compelling Copy */}
        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-12 h-0.5 bg-yellow-500" />
            <span className="text-[#1854a1] font-bold uppercase tracking-[4px] text-xs">
              Who We Are
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-slate-900 mb-8"
          >
            Pioneering the <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1854a1] to-blue-500">Solar Revolution</span> with Precision
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-slate-600 leading-relaxed mb-10"
          >
            We don’t just install panels; we engineer sustainable financial assets. 
            Our end-to-end EPC solutions transform underutilized rooftops into high-yield 
            clean energy powerhouses.
          </motion.p>

          {/* Animated Features List */}
          <div className="space-y-6 mb-12">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                viewport={{ once: true }}
                className="group flex gap-5 p-4 rounded-2xl hover:bg-blue-50 transition-colors duration-300"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center text-[#1854a1] group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* High-Impact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
          >
            <button className="group relative overflow-hidden bg-[#1854a1] px-10 py-5 rounded-2xl shadow-[0_20px_40px_rgba(24,84,161,0.2)] hover:shadow-[0_25px_50px_rgba(24,84,161,0.3)] transition-all">
              <div className="relative z-10 flex items-center gap-4">
                <span className="text-white font-bold uppercase tracking-wider text-sm">
                  Start Your Journey
                </span>
                <ArrowRight className="text-yellow-400 group-hover:translate-x-2 transition-transform" size={20} strokeWidth={3} />
              </div>
              {/* Button Shine Effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}