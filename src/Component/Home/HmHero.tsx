import { useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring, easeOut } from "framer-motion";

const HeroSection = () => {
  /* ------------------ Parallax Mouse Effect ------------------ */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  const smoothRotateX = useSpring(rotateX, { stiffness: 100, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: { clientX: number; clientY: number; }) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  /* ------------------ Animation Variants ------------------ */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: easeOut  },
    },
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">

      {/* 🔥 Animated Gradient Glow Background */}
      <motion.div
        animate={{ 
          background: [
            "radial-gradient(circle at 20% 30%, rgba(59,130,246,0.3), transparent 60%)",
            "radial-gradient(circle at 80% 70%, rgba(16,185,129,0.3), transparent 60%)",
            "radial-gradient(circle at 40% 50%, rgba(236,72,153,0.3), transparent 60%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 z-0"
      />

      {/* 🎬 Background Video */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://v.ftcdn.net/04/21/23/22/700_F_421232255_XFEualNPGMFa8k0QkcQoryI4NSmECDqZ_ST.mp4"
          type="video/mp4"
        />
      </motion.video>

      {/* 🌫 Glass Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10"></div>

      {/* ✨ Floating Light Blurs */}
      <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-20 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl bottom-20 right-10 animate-pulse"></div>

      {/* 🎯 Content with Parallax Tilt */}
      <motion.div
        style={{ rotateX: smoothRotateX, rotateY: smoothRotateY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-black text-white tracking-tight mb-6"
        >
          Build{" "}
          <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-400 to-emerald-400 animate-gradient">
            Beyond
          </span>{" "}
          Boundaries
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light"
        >
          We blend cinematic visuals with high-performance code to create
          unforgettable digital experiences.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          {/* Magnetic Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-black rounded-full font-bold shadow-lg hover:shadow-white/40 transition-all"
          >
            Start Project
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 text-white border border-white/40 backdrop-blur-xl rounded-full font-bold"
          >
            Watch Showreel
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ⬇️ Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase mb-2">
            Scroll
          </span>
          <div className="w-0.5 h-12 bg-linear-to-b from-white to-transparent"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
