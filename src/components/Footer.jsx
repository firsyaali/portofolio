const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 border-t border-white/10 pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          {/* Brand */}
          <div>
            <h1 className="text-2xl font-bold tracking-tighter mb-2">
              Kalcer <span className="text-gradient">Developer</span>
            </h1>
            <p className="text-sm text-slate-500">
              © 2026 Ali Akbar. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm font-medium text-slate-300">
            <a
              href="#beranda"
              className="hover:text-violet-400 transition-colors"
            >
              Beranda
            </a>
            <a
              href="#proyek"
              className="hover:text-violet-400 transition-colors"
            >
              Project
            </a>
            <a
              href="#kontak"
              className="hover:text-violet-400 transition-colors"
            >
              Kontak
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              {
                link: "https://github.com/firsyaali",
                icon: "ri-github-fill",
              },
              {
                link: "https://instagram.com/mfaliakbar",
                icon: "ri-instagram-fill",
              },
              {
                link: "https://linkedin.com/in/firsya13",
                icon: "ri-linkedin-fill",
              },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-violet-600 hover:text-white transition-all duration-300 border border-white/5"
              >
                <i className={`${social.icon} text-xl`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
