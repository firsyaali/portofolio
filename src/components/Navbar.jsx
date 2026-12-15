import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [active, setActive] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setActive(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang", href: "#tentang" },
    { name: "Proyek", href: "#proyek" },
    { name: "Kontak", href: "#kontak" },
  ];

  const menuVars = {
    initial: { scaleY: 0 },
    animate: {
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] },
    },
    exit: {
      scaleY: 0,
      transition: { delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const containerVars = {
    initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
    open: {
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.09,
        staggerDirection: 1,
      },
    },
  };

  const mobileLinkVars = {
    initial: {
      y: "30vh",
      transition: { duration: 0.5, ease: [0.37, 0, 0.63, 1] },
    },
    open: { y: 0, transition: { duration: 0.7, ease: [0, 0.55, 0.45, 1] } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        active
          ? "py-4 bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="logo z-50 relative">
          <a href="#">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter cursor-pointer text-white">
              Kalcer <span className="text-gradient">Developer</span>
            </h1>
          </a>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="relative text-sm font-medium text-slate-300 hover:text-white transition-colors uppercase tracking-wide group"
              >
                {item.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-violet-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-2xl text-white cursor-pointer z-50 relative bg-white/10 p-2 rounded-md backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVars}
              initial="initial"
              animate="animate"
              exit="exit"
              // PERUBAHAN DI SINI:
              // 1. bg-slate-950/90 (Semi transparan, bukan solid)
              // 2. backdrop-blur-lg (Efek blur kuat)
              className="fixed left-0 top-0 w-full h-screen bg-slate-950/90 backdrop-blur-lg origin-top flex flex-col justify-center items-center z-40"
            >
              <motion.div
                variants={containerVars}
                initial="initial"
                animate="open"
                exit="initial"
                className="flex flex-col gap-6 text-center"
              >
                {navLinks.map((item) => (
                  <div key={item.name} className="overflow-hidden">
                    <motion.div variants={mobileLinkVars}>
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="text-3xl font-bold text-white hover:text-violet-400 transition-colors"
                      >
                        {item.name}
                      </a>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
