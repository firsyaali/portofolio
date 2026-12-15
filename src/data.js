import HeroImage from "/assets/Foto1 (3).png";
import HeroImage2 from "/assets/hero-img.webp";

const Image = {
  HeroImage,
  HeroImage2
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/vue.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/laravel.png";
import Tools8 from "/assets/tools/golang.png";
// import Tools9 from "/assets/tools/ai.png";
// import Tools10 from "/assets/tools/canva.png";
// import Tools11 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools3,
    nama: "Vue JS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Laravel",
    ket: "Framework",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Golang",
    ket: "Framework",
    dad: "800",
  },
  // {
  //   id: 9,
  //   gambar: Tools9,
  //   nama: "Adobe Illustrator",
  //   ket: "Design App",
  //   dad: "900",
  // },
  // {
  //   id: 10,
  //   gambar: Tools10,
  //   nama: "Canva",
  //   ket: "Design App",
  //   dad: "1000",
  // },
  // {
  //   id: 11,
  //   gambar: Tools11,
  //   nama: "Figma",
  //   ket: "Design App",
  //   dad: "1100",
  // },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
// import Proyek3 from "/assets/proyek/proyek3.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "KasirKu",
    desk: "Digitalisasi UMKM melalui kasir digital dan manajemen keuangan untuk membantu UMKM berkembang",
    tools: ["Laravel", "Inertia.js", "Vue.js"],
    dad: "200",
    link: ""
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "RuangDesa",
    desk: "Platform digital sebagai sarana keterbukaan informasi dan transparansi pengelolaan anggaran desa",
    tools: ["Vite", "React.js", "Golang"],
    dad: "300",
    link: ""
  },
  // {
  //   id: 3,
  //   gambar: Proyek3,
  //   nama: "BisaKerja",
  //   desk: "",
  //   tools: ["Vite", "React.js", "Golang"],
  //   dad: "400",
  // },
];
