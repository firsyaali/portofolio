import { motion } from "framer-motion";
import DataImage from "./data";
import { listTools, listProyek } from "./data";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// --- REUSABLE ANIMATION COMPONENTS ---

const Reveal = ({ children, delay = 0, width = "fit-content" }) => {
  return (
    <div style={{ position: "relative", width, overflow: "visible" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }} // Reset animasi jika 30% elemen terlihat
        transition={{ duration: 0.8, delay: delay, ease: [0.25, 1, 0.5, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// --- VARIANTS ANIMASI GRID ---

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Jeda antar item
      delayChildren: 0.2,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 10 },
  },
};

function App() {
  const sectionClass =
    "min-h-screen w-full snap-start snap-always flex flex-col justify-center pt-32 md:pt-10 pb-10 relative";

  return (
    <div className="flex flex-col font-inter selection:bg-violet-500 selection:text-whit text-slate-200">
      <Navbar />

      {/* BACKGROUND ACCENTS & DECORATION */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:48px_48px]"></div>
        <div className="absolute inset-0 bg-slate-950 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/30 rounded-full blur-[128px]"
        />

        {/* Blob Kanan Bawah (Fuchsia) */}
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-600/20 rounded-full blur-[128px]"
        />

        {/* Blob Tengah (Indigo - Kedip perlahan) */}
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]"
        />
      </div>

      {/* WRAPPER UTAMA */}
      <div className="w-full">
        {}
        <div className={sectionClass} id="beranda">
          <div className="container max-w-10xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-center w-full">
              <div className="order-1 md:order-1 flex flex-col items-center md:items-end text-center md:text-right relative z-20">
                <Reveal>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-900/30 border border-violet-500/30 text-violet-300 text-xs mb-6">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></span>
                    Open to Work
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4 tracking-tight drop-shadow-lg">
                    Ali <br /> <span className="text-gradient">Akbar</span>
                  </h1>
                </Reveal>

                <Reveal delay={0.2}>
                  <h2 className="text-xl md:text-2xl text-slate-400 font-medium tracking-wide uppercase drop-shadow-md">
                    Web Developer
                  </h2>
                </Reveal>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative order-2 md:order-2 flex justify-center -mt-16 md:mt-0 z-10"
              >
                {/* Glow Background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-violet-600/40 rounded-full blur-[80px] md:blur-[100px]"></div>

                <motion.img
                  animate={{ y: [0, -20, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  src={DataImage.HeroImage}
                  alt="Ali Akbar"
                  // Tambahkan 'mask-image' gradient agar bagian bawah gambar agak memudar menyatu dengan deskripsi (opsional)
                  className="relative z-10 w-full max-w-[320px] md:max-w-[480px] object-contain drop-shadow-2xl [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
                />
              </motion.div>

              {}
              {}
              <div className="order-3 flex flex-col items-center md:items-start text-center md:text-left z-20 relative">
                <Reveal delay={0.3}>
                  {/* Tambahkan background tipis di text mobile agar terbaca jelas jika kena gambar */}
                  <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-sm md:bg-transparent bg-slate-950/50 backdrop-blur-sm p-4 md:p-0 rounded-xl md:rounded-none border md:border-none border-white/5">
                    Mengubah ide menjadi website yang{" "}
                    <span className="text-white font-semibold">
                      Cepat, Estetik, & Fungsional
                    </span>
                    .
                  </p>
                </Reveal>

                <Reveal delay={0.4}>
                  <div className="flex flex-col sm:flex-row gap-5 w-full md:w-auto">
                    <a
                      href="#proyek"
                      className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-semibold text-lg transition-all shadow-lg hover:shadow-violet-500/50 hover:-translate-y-1"
                    >
                      Lihat Karya
                    </a>
                    <a
                      href="#kontak"
                      className="px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:-translate-y-1 transition-all font-semibold text-lg"
                    >
                      Hubungi Saya
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        {/* --- TENTANG SECTION --- */}
        <div className={sectionClass} id="tentang">
          <div className="container max-w-screen-xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }} // Reset animasi
              transition={{ duration: 0.8 }}
              className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none"></div>

              <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center relative z-10">
                <div className="relative hidden md:block overflow-hidden rounded-xl">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    src={DataImage.HeroImage2}
                    className="w-full h-[300px] object-cover"
                    alt="About Me"
                  />
                </div>
                <div>
                  <Reveal>
                    <h2 className="text-3xl font-bold mb-6">
                      Di Balik <span className="text-gradient">Kode</span>
                    </h2>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="text-slate-300 leading-loose mb-8 text-lg">
                      Website bukan sekadar tampilan, tapi aset digital. Saya
                      fokus menciptakan website yang{" "}
                      <span className="text-white font-semibold">
                        Cepat, Responsif, dan Modern
                      </span>
                      .
                    </p>
                  </Reveal>

                  <div className="flex gap-10 border-t border-white/10 pt-8">
                    <Reveal delay={0.2}>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                          10<span className="text-violet-500">+</span>
                        </h3>
                        <p className="text-sm text-slate-400">Proyek Selesai</p>
                      </div>
                    </Reveal>
                    <Reveal delay={0.3}>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                          1<span className="text-violet-500">+</span>
                        </h3>
                        <p className="text-sm text-slate-400">
                          Tahun Pengalaman
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* --- TOOLS SECTION --- */}
        <div className={sectionClass} id="tools">
          <div className="container max-w-screen-xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <Reveal width="100%">
                <h2 className="text-3xl font-bold mb-4">Tech Stack & Tools</h2>
                <p className="text-slate-400">
                  Senjata andalan dalam membangun aplikasi modern
                </p>
              </Reveal>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-50px" }}
              className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6"
            >
              {listTools.map((tool) => (
                <motion.div
                  key={tool.id}
                  variants={staggerItem}
                  className="glass-card p-6 rounded-xl hover:border-violet-500/30 transition-colors flex items-center gap-4 group cursor-default"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-slate-800 rounded-lg group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                    <img
                      src={tool.gambar}
                      alt={tool.nama}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-200 group-hover:text-white transition-colors">
                      {tool.nama}
                    </h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wider group-hover:text-slate-300 transition-colors">
                      {tool.ket}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- PROJECT SECTION (Optimized) --- */}
        <div className={sectionClass} id="proyek">
          <div className="container max-w-screen-xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 px-2">
              <Reveal>
                <h2 className="text-4xl font-bold mb-2">Selected Projects</h2>
                <p className="text-slate-400">
                  Beberapa karya terbaik yang pernah saya buat
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <a
                  href="#"
                  className="hidden md:inline-block text-violet-400 hover:text-white transition-colors border-b border-transparent hover:border-violet-400"
                >
                  Lihat Semua &rarr;
                </a>
              </Reveal>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
              className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
            >
              {listProyek.map((proyek) => (
                <motion.div
                  key={proyek.id}
                  variants={staggerItem}
                  // will-change-transform membantu performa GPU mengurangi lag
                  className="will-change-transform group rounded-2xl bg-slate-900/50 border border-white/5 overflow-hidden hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-900/10 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative overflow-hidden h-56 flex-shrink-0">
                    <img
                      src={proyek.gambar}
                      alt={proyek.nama}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
                      <a
                        href={proyek.link}
                        target="_blank"
                        rel="noreferrer"
                        className="w-12 h-12 flex items-center justify-center bg-white rounded-full text-slate-950 hover:bg-violet-500 hover:text-white transition-all transform hover:scale-110"
                      >
                        <i className="ri-external-link-line text-xl"></i>
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-violet-400 transition-colors">
                      {proyek.nama}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                      {proyek.desk}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {proyek.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold tracking-wider py-1 px-3 rounded-full bg-slate-800 text-slate-300 border border-white/5 group-hover:border-violet-500/20 transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- CONTACT SECTION & FOOTER --- */}
        <div className={`${sectionClass} justify-between`} id="kontak">
          {/* Form Content (Tengah Layar) */}
          <div className="container max-w-screen-xl mx-auto px-6 md:px-12 flex-grow flex flex-col justify-center">
            <Reveal width="100%">
              <div className="glass-card rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto border-violet-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-600/20 blur-[80px] rounded-full -z-10 animate-pulse"></div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Punya Ide Menarik?
                </h2>
                <p className="text-slate-300 mb-10 text-lg">
                  Mari kita bicarakan bagaimana saya bisa membantu bisnis Anda
                  berkembang.
                </p>

                <form
                  action="https://formsubmit.co/firsyaali@gmail.com"
                  method="POST"
                  className="max-w-xl mx-auto space-y-4 text-left"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="nama"
                      placeholder="Nama Lengkap"
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-violet-500 focus:bg-slate-900 transition-all placeholder:text-slate-600"
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-violet-500 focus:bg-slate-900 transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>
                  <textarea
                    name="pesan"
                    rows="4"
                    placeholder="Ceritakan tentang proyek Anda..."
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-violet-500 focus:bg-slate-900 transition-all placeholder:text-slate-600 resize-none"
                    required
                  ></textarea>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-violet-600/25"
                  >
                    Kirim Pesan
                  </motion.button>
                </form>
              </div>
            </Reveal>
          </div>

          {/* Footer (Menempel di bawah section Kontak) */}
          <div className="w-full mt-auto pt-5">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
