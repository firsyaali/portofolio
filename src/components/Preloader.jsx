import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  // Varian untuk Gerakan Kata (Hanya untuk MASUK/Entry)
  const wordVariants = {
    initial: { y: 150, opacity: 0, filter: "blur(10px)" },
    animate: (i) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        delay: i * 0.3,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
    // Kita hapus exit scale dari sini agar tidak terpotong (clip)
  };

  // Varian Baru: Untuk Container Utama (Menangani ZOOM KELUAR)
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.3, // Mengatur urutan muncul anak-anaknya
      },
    },
    exit: {
      scale: 20, // Container yang membesar, bukan teksnya
      opacity: 0,
      filter: "blur(20px)",
      transition: { duration: 0.8, ease: "easeIn" },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950 overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.4 } }} // Background hilang belakangan
        >
          {/* PERBAIKAN: 
            Gunakan motion.div di wrapper ini.
            Efek scale (zoom) ditaruh di sini agar "kotak" pembungkusnya ikut membesar.
          */}
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative flex items-center gap-4 md:gap-6"
          >
            {/* KATA PERTAMA: Ali */}
            <div className="overflow-hidden relative">
              <motion.h1
                custom={0}
                variants={wordVariants}
                className="text-6xl md:text-8xl font-bold text-white tracking-tighter origin-center"
              >
                Kalcer
              </motion.h1>
            </div>

            {/* KATA KEDUA: Akbar */}
            <div className="overflow-hidden relative">
              <motion.h1
                custom={1}
                variants={wordVariants}
                className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500 tracking-tighter origin-center"
              >
                Developer
              </motion.h1>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
