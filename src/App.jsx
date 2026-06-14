import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X, Minus, Square, Wifi, Battery, ChevronRight,
  ExternalLink, Search, Power, Mail, Phone, BookOpen, Award, GraduationCap, MapPin, LayoutGrid, Calendar
} from 'lucide-react';

// Menggunakan icon 3D premium bergaya Windows 11 (Fluent Design) asli (bukan hasil AI)
const ICONS_3D = {
  user: "/IMG_2759.jpg",
  experience: "https://img.icons8.com/fluency/96/portfolio.png",
  skills: "https://img.icons8.com/fluency/96/services.png",
  projects: "https://img.icons8.com/fluency/96/folder-invoices--v2.png",
  contact: "https://img.icons8.com/fluency/96/mail.png",
  education: "https://img.icons8.com/fluency/96/graduation-cap.png",
  certification: "https://img.icons8.com/fluency/96/diploma.png",
  books: "https://img.icons8.com/fluency/96/book.png",
  windows: "https://img.icons8.com/fluency/144/windows-11.png"
};

// Komponen SVG manual untuk menggantikan logo Linkedin
const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- KOMPONEN KONTEN PORTFOLIO ---

// Komponen Hover Slider Otomatis (Skenario A)
const HoverImageGallery = ({ children, images }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let interval;
    if (isHovered) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 1200);
    } else {
      setCurrentIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  return (
    <div
      className="relative cursor-pointer transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-800/30 rounded-xl p-2 -m-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={(e) => setCoords({ x: e.clientX, y: e.clientY })}
    >
      {children}
      {isHovered && images && images.length > 0 && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed z-[9999] pointer-events-none rounded-xl overflow-hidden shadow-2xl border-2 border-white/50 backdrop-blur-sm bg-black/10"
          style={{
            top: coords.y + 6,
            left: coords.x + 6,
            width: '200px',
            height: '260px'
          }}
        >
          <img
            src={images[currentIndex]}
            alt="Gallery slide"
            className="w-full h-full object-cover"
            className="w-full h-full object-contain"
          />
          <div className="absolute bottom-2 left-0 w-full flex justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${idx === currentIndex ? 'w-4 bg-blue-500' : 'w-1.5 bg-white/70'}`}
              />
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

const AboutContent = () => {
  const aboutImages = ['/about-1.jpg', '/about-2.jpg', '/about-3.jpg', '/about-4.jpg', '/about-5.jpg'];

  return (
    <div className="p-6 text-gray-800 dark:text-gray-100 flex flex-col items-center md:items-start md:flex-row gap-10">
      <div className="w-40 h-40 rounded-full border-4 border-white shadow-xl overflow-hidden flex-shrink-0 bg-gray-200">
        {/* GANTI src di bawah ini jika Anda ingin memasukkan foto profil lokal Anda, contoh: src="./foto-fairuz.jpg" */}
        <img
          src="./Foto-Profile.jpg"
          alt="Fairuz Addailamy Harits"
          className="w-40 h-40 object-cover"
        />
      </div>
      <HoverImageGallery images={aboutImages}>
        <div className="mt-2">
          <h2 className="text-3xl font-bold mb-1 text-slate-800 dark:text-white">Fairuz Addailamy Harits</h2>
          <h3 className="text-xl text-blue-600 dark:text-blue-400 mb-4 font-semibold">Network Engineer</h3>
          <p className="mb-4 leading-relaxed text-gray-600 dark:text-gray-300">
            Greetings! Saya Fairuz Addailamy Harits, seorang Network Engineer yang berfokus pada <strong>Troubleshooting</strong> dan <strong>Problem Solving</strong>. Saya berpengalaman sebagai Computer Network Engineer yang berspesialisasi dalam analisis jaringan berskala besar dan manajemen data operasional.
          </p>
          <p className="leading-relaxed text-gray-600 dark:text-gray-300">
            Saya memiliki filosofi untuk mengubah tantangan teknis menjadi peluang berharga. Silakan telusuri folder-folder proyek saya di sini untuk memahami bagaimana saya mendesain, mengonfigurasi, dan menyelesaikan masalah pada infrastruktur IT.
          </p>
        </div>
      </HoverImageGallery>
    </div>
  );
};

const EducationContent = () => {
  const palcomtechImages = ['/edu-palcomtech-1.jpg', '/edu-palcomtech-2.jpg', '/edu-palcomtech-3.jpg', '/edu-palcomtech-4.jpg', '/edu-palcomtech-5.jpg'];
  const idnImages = ['/edu-idn-1.jpg', '/edu-idn-2.jpg', '/edu-idn-3.jpg', '/edu-idn-4.jpg', '/edu-idn-5.jpg'];

  return (
    <div className="p-6 text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-slate-800 dark:text-white flex items-center gap-2">
        <GraduationCap className="text-blue-500" /> Riwayat Pendidikan
      </h2>
      <div className="space-y-6">
        <HoverImageGallery images={palcomtechImages}>
          <div className="relative pl-6 border-l-2 border-blue-500">
            <div className="absolute -left-2 top-1.5 w-3.5 h-3.5 bg-blue-500 rounded-full border-2 border-white dark:border-gray-900"></div>
            <h3 className="text-lg font-bold">Palcomtech University</h3>
            <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">S1 - Jurusan Informatika (Sedang Berjalan)</p>
            <p className="text-xs text-gray-400 mb-2">Angkatan 202?</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Saat ini saya aktif kuliah sebagai mahasiswa Informatika di Universitas Palcomtech. Saya memilih jurusan ini karena sangat sesuai dengan minat, bakat, serta visi karir saya ke depan di bidang teknologi informasi.
            </p>
          </div>
        </HoverImageGallery>

        <HoverImageGallery images={idnImages}>
          <div className="relative pl-6 border-l-2 border-gray-300 dark:border-gray-700">
            <div className="absolute -left-2 top-1.5 w-3.5 h-3.5 bg-gray-400 rounded-full border-2 border-white dark:border-gray-900"></div>
            <h3 className="text-lg font-bold">SMK IDN Boarding School Jonggol - Bogor</h3>
            <p className="text-sm text-gray-500 font-semibold">Teknik Komputer dan Jaringan (TKJ)</p>
            <p className="text-xs text-gray-400 mb-2">Lulus Tahun 2022</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              IDN (*Islamic Development Network*) merupakan sekolah pesantren modern yang berfokus penuh pada penguasaan IT, kemampuan Bahasa Inggris yang aktif, dan penanaman Agama. Di sekolah ini, dasar-dasar keahlian *networking* saya terbentuk dengan sangat kuat melalui berbagai praktikum lab tingkat tinggi.
            </p>
          </div>
        </HoverImageGallery>
      </div>
    </div>
  );
};

const ExperienceContent = () => {
  const chefImages = ['/Chef1.jpg', '/Chef2.jpg', '/Chef3.jpg', '/Chef4.jpg', '/Chef5.png'];
  const gloftechImages = ['/exp-gloftech-1.jpg', '/exp-gloftech-2.jpg', '/exp-gloftech-3.jpg', '/exp-gloftech-4.jpg', '/exp-gloftech-5.jpg'];
  const grapariImages = ['/exp-grapari-1.jpg', '/exp-grapari-2.jpg', '/exp-grapari-3.jpg', '/exp-grapari-4.jpg', '/exp-grapari-5.jpg'];
  const traineridn = ['/exp-idn-1.jpg', '/exp-idn-2.jpg', '/exp-idn-3.jpg', '/exp-idn-4.jpg', '/exp-idn-5.jpg'];
  const smkdarussalam = ['/exp-darussalam-1.jpg', '/exp-darussalam-2.jpg', '/exp-darussalam-3.jpg', '/exp-darussalam-4.jpg', '/exp-darussalam-5.jpg'];
  const smkmuhammadiyah = ['/exp-muhammadiyah-1.jpg', '/exp-muhammadiyah-2.jpg', '/exp-muhammadiyah-3.jpg', '/exp-muhammadiyah-4.jpg', '/exp-muhammadiyah-5.jpg'];


  return (
    <div className="p-6 text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-slate-800 dark:text-white flex items-center gap-2">
        <MapPin className="text-amber-500" /> Pengalaman Kerja & Trainer
      </h2>

      <div className="space-y-8">
        {/* Kerja 1 */}
        <HoverImageGallery images={chefImages}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded">Pekerjaan</span>
              <h3 className="text-lg font-bold">Chef / Kitchen Leader</h3>
            </div>
            <p className="text-sm text-gray-500 mb-1">Taretan Restaurant — Turki</p>
            <p className="text-xs text-gray-400 mb-2">Masa Kerja: ± 6 Bulan</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Saya mengawali karir dari bawah sebagai pencuci piring (*dishwasher*) hingga berhasil mendapatkan promosi luar biasa menjadi Pemimpin Dapur (*Kitchen Leader*). Pengalaman internasional ini melatih kemampuan kepemimpinan saya, manajemen waktu yang ketat, dan ketahanan tinggi saat bekerja di bawah tekanan tinggi dapur restoran Turki.
            </p>
          </div>
        </HoverImageGallery>

        {/* Kerja 2 */}
        <HoverImageGallery images={gloftechImages}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded">Magang</span>
              <h3 className="text-lg font-bold">PT. GLOFTECH (PT Global Future Technologies)</h3>
            </div>
            <p className="text-sm text-gray-500 mb-1">Bandung — Jawa Barat</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Magang industri kedua saya berfokus pada analisis sirkulasi pendapatan bisnis dan infrastruktur telekomunikasi kantor. Saya mempelajari sistem **PABX** (sistem sambungan telepon internal) dan mengoperasikan serta menganalisis input/output data kas operasional melalui sistem **Moka POS** secara komprehensif.
            </p>
          </div>
        </HoverImageGallery>

        {/* Kerja 3 */}
        <HoverImageGallery images={grapariImages}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded">Magang</span>
              <h3 className="text-lg font-bold">PT. GRAPARI Telkomsel</h3>
            </div>
            <p className="text-sm text-gray-500 mb-1">Palembang — Sumatera Selatan</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Magang perdana saya di GraPARI memberikan pemahaman mendalam tentang ekosistem pemasaran korporat. Saya mempelajari bagaimana sebuah provider telekomunikasi terbesar melakukan *marketing*, mempromosikan produk kartu perdana (seperti SimPATI, dkk), mengelola penjualan, serta menjaga performa layanan pelanggan secara langsung di lapangan.
            </p>
          </div>
        </HoverImageGallery>

        {/* Trainer Section */}
        <div className="border-t pt-6">
          <h3 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400 flex items-center gap-2">
            <Calendar size={18} /> Pengalaman Pengajar (Trainer)
          </h3>
          <div className="space-y-4">
            <HoverImageGallery images={traineridn}>
              <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
                <h4 className="font-bold text-sm">1. Trainer Guru at IDN (2023)</h4>
                <p className="text-xs text-gray-500 mb-1">Program "IDN Mengajar" Tahunan</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">Mengajar guru-guru dari berbagai sekolah yang mendaftar di IDN dengan kurikulum MTCNA, MTCRE, hingga RPL.</p>
              </div>
            </HoverImageGallery>

            <HoverImageGallery images={smkdarussalam}>
              <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
                <h4 className="font-bold text-sm">2. Trainer at SMK Darussalam Tarogong</h4>
                <p className="text-xs text-gray-500 mb-1">Garut, Jawa Barat</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">Melatih para guru tentang cara membangun dan mengonfigurasi jaringan RT/RW Net berskala mandiri menggunakan provider utama seperti IndiHome, MyRepublic, dll.</p>
              </div>
            </HoverImageGallery>
            <HoverImageGallery images={smkmuhammadiyah}>
              <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
                <h4 className="font-bold text-sm">3. Trainer at SMK Muhammadiyah 03 Sukaraja</h4>
                <p className="text-xs text-gray-500 mb-1">Belitang BK10 / Baturaja, Sumatera Selatan (Selama 8 Hari)</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">Memberikan kelas bootcamp intensif materi MikroTik dan Cisco kepada seluruh siswa tingkat akhir.</p>
              </div>
            </HoverImageGallery>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillsContent = () => (
  <div className="p-6 text-gray-800 dark:text-gray-100">
    <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-slate-800 dark:text-white flex items-center gap-2">
      <Award className="text-green-500" /> Keahlian Saya
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold mb-4 text-lg text-blue-600 dark:text-blue-400">Penguasaan Perangkat</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1 font-semibold"><span>MikroTik (MTCNA, MTCRE, MTCINE)</span><span>75%</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden"><div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '75%' }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1 font-semibold"><span>Cisco (CCNA, CCIE Level)</span><span>50%</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden"><div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: '50%' }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1 font-semibold"><span>Troubleshooting & Lab Problem Solving</span><span>60%</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden"><div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: '60%' }}></div></div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-bold mb-4 text-lg text-blue-600 dark:text-blue-400">Silabus Jaringan Yang Dikuasai</h3>
        <div className="space-y-4 text-xs md:text-sm">
          <div>
            <strong className="text-gray-700 dark:text-gray-300 block mb-1">⚡ MikroTik Suite:</strong>
            <p className="text-gray-500 dark:text-gray-400">
              MikroTik Access, NAT, Package Management (Enable/Disable, Upgrade/Downgrade), User Management, Configuration Import/Reset, Identity, NTP, Wireless Bridge, VAP Nstreme, MAC Filtering, Firewall Filter Rules, Logging, Web Blocking, Simple Queue, PCQ, Mangle, Hotspot Setup, DHCP, NetCut Prevention, Walled Garden, IP Binding.
            </p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300 block mb-1">⚡ Cisco Suite:</strong>
            <p className="text-gray-500 dark:text-gray-400">
              VLAN & Trunking, Allowed Trunk, Trunk Multi-layer Switch, InterVLAN Routing, SVI, VTP, DHCP Server/Relay, DHCP MLS, Port-Security, SSH & Telnet, EtherChannel, Static Routing, Dynamic Routing (EIGRP, OSPF), ACL (Standard & Extended), NAT, Tunneling.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ProjectsContent = () => (
  <div className="p-6 text-gray-800 dark:text-gray-100">
    <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-slate-800 dark:text-white flex items-center gap-2">
      <BookOpen className="text-purple-500" /> Publikasi Buku & Proyek Terbaik
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Buku */}
      <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
        <div className="h-44 bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center p-4">
          <div className="text-center">
            <h4 className="text-white font-black text-xl drop-shadow-md">THINK OUTSIDE MTCNA</h4>
            <p className="text-white/80 text-xs mt-1">Modul & Buku Pembelajaran Jaringan</p>
          </div>
        </div>
        <div className="p-4">
          <span className="px-2 py-0.5 text-xs font-semibold bg-purple-100 text-purple-800 rounded">Buku Publikasi</span>
          <h3 className="font-bold text-lg mt-2 mb-1">Modul Belajar (MTCNA, MTCRE, & CCNA)</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Sebagai syarat wajib kelulusan di SMK IDN, saya merancang dan menulis 3 buku panduan praktikum jaringan (MTCNA, MTCRE, dan CCNA). Buku-buku ini dicetak dan digunakan secara resmi sebagai modul ajar adik-adik kelas di angkatan berikutnya.
          </p>
        </div>
      </div>

      {/* BootCamp CCIE */}
      <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
        <div className="h-44 bg-gradient-to-r from-blue-600 to-indigo-700 flex items-center justify-center p-4">
          <div className="text-center">
            <h4 className="text-white font-black text-xl drop-shadow-md">BOOTCAMP CCIE & MTCINE</h4>
            <p className="text-white/80 text-xs mt-1">Expert Level Training Lab</p>
          </div>
        </div>
        <div className="p-4">
          <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-800 rounded">Best Project</span>
          <h3 className="font-bold text-lg mt-2 mb-1">BootCamp Jaringan Tingkat Tinggi</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Laboratorium jaringan tingkat lanjut untuk implementasi kurikulum CCIE (Cisco Certified Internetwork Expert) dan MTCINE (MikroTik Certified Inter-networking Engineer) untuk optimasi jaringan core berskala global.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const CertificationContent = () => {
  const mtcnaImages = ['/cert-mtcna-1.jpg', '/cert-mtcna-2.jpg', '/cert-mtcna-3.jpg', '/cert-mtcna-4.jpg', '/cert-mtcna-5.jpg'];
  const mtcreImages = ['/cert-mtcre-1.jpg', '/cert-mtcre-2.jpg', '/cert-mtcre-3.jpg', '/cert-mtcre-4.jpg', '/cert-mtcre-5.jpg'];
  const tahfidzImages = ['/cert-tahfidz-1.jpg', '/cert-tahfidz-2.jpg', '/cert-tahfidz-3.jpg', '/cert-tahfidz-4.jpg', '/cert-tahfidz-5.jpg'];

  return (
    <div className="p-6 text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-slate-800 dark:text-white flex items-center gap-2">
        <Award className="text-blue-500" /> Sertifikasi Internasional & Prestasi
      </h2>

      <div className="space-y-6">
        {/* MTCNA */}
        <HoverImageGallery images={mtcnaImages}>
          <div className="p-4 bg-gray-50 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">MikroTik Certified Network Associate (MTCNA)</h3>
                <p className="text-xs text-gray-400 mt-1">Diterbitkan oleh MikroTik SIA - Riga, Latvia</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">Aktif</span>
            </div>
            <p className="text-sm mt-3 font-mono text-blue-600 dark:text-blue-400">Sertifikasi ID: 1910NA8710 (25-10-2019)</p>
          </div>
        </HoverImageGallery>

        {/* MTCRE */}
        <HoverImageGallery images={mtcreImages}>
          <div className="p-4 bg-gray-50 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">MikroTik Certified Routing Engineer (MTCRE)</h3>
                <p className="text-xs text-gray-400 mt-1">Diterbitkan oleh MikroTik SIA - Riga, Latvia</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">Aktif</span>
            </div>
            <p className="text-sm mt-3 font-mono text-blue-600 dark:text-blue-400">Sertifikasi ID: 1912RE3884 (02-12-2019)</p>
          </div>
        </HoverImageGallery>

        {/* Tahfidz */}
        <HoverImageGallery images={tahfidzImages}>
          <div className="p-4 bg-gray-50 dark:bg-gray-800/30 border border-gray-200 dark:border-gray-800 rounded-xl">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">Sertifikat Hafalan Al-Qur'an (Tahfidz)</h3>
            <p className="text-xs text-gray-400 mt-1">Pesantren Al-Ma'tuq & IDN Boarding School</p>
            <p className="text-sm mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
              Alhamdulillah, selain di bidang IT, saya juga mendapatkan sertifikasi resmi hafalan Al-Qur'an. Saat menempuh bangku SMP, saya menyelesaikan hafalan **5 Juz** di Pesantren Al-Ma'tuq, dan saat SMK di IDN saya menambah **2 Juz** (Juz 23, 24, 25). Total hafalan yang tersertifikasi adalah **7 Juz**.
            </p>
          </div>
        </HoverImageGallery>
      </div>
    </div>
  );
};

const ContactContent = () => (
  <div className="p-6 text-gray-800 dark:text-gray-100 flex flex-col items-center justify-center h-full min-h-[400px]">
    <h2 className="text-3xl font-bold mb-2 text-slate-800 dark:text-white">Hubungi Saya</h2>
    <p className="text-gray-500 dark:text-gray-400 mb-8 text-center max-w-md">Saya sangat terbuka untuk mendiskusikan penawaran kerja sama, lowongan pekerjaan, atau berdiskusi seputar dunia IT.</p>

    <div className="flex flex-col gap-4 w-full max-w-sm">
      <a href="mailto:fairuzharits@gmail.com" className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:shadow-md transition-all">
        <Mail className="w-8 h-8 text-red-500" />
        <div>
          <span className="block text-xs text-gray-400">Email Address</span>
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-sm">fairuzharits@gmail.com</span>
        </div>
      </a>
      <a href="https://www.linkedin.com/in/addailamy" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:shadow-md transition-all">
        <LinkedinIcon className="w-8 h-8 text-blue-600" />
        <div>
          <span className="block text-xs text-gray-400">LinkedIn Profile</span>
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-sm">linkedin.com/in/addailamy</span>
        </div>
      </a>
      <a href="https://www.LearnToJaringan.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:shadow-md transition-all">
        <ExternalLink className="w-8 h-8 text-green-600" />
        <div>
          <span className="block text-xs text-gray-400">Website Resmi</span>
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-sm">LearnToJaringan.com</span>
        </div>
      </a>
      <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/20">
        <Phone className="w-8 h-8 text-blue-500" />
        <div>
          <span className="block text-xs text-gray-400">Phone & Instagram</span>
          <span className="font-semibold text-gray-700 dark:text-gray-200 text-sm">+6285117473635 | @Addailamy</span>
        </div>
      </div>
    </div>
  </div>
);

// --- ARRAY DATA APLIKASI ---
const APPS = [
  { id: 'about', title: 'Tentang Saya', iconUrl: ICONS_3D.user, content: <AboutContent /> },
  { id: 'education', title: 'Pendidikan', iconUrl: ICONS_3D.education, content: <EducationContent /> },
  { id: 'experience', title: 'Pengalaman', iconUrl: ICONS_3D.experience, content: <ExperienceContent /> },
  { id: 'skills', title: 'Keahlian', iconUrl: ICONS_3D.skills, content: <SkillsContent /> },
  { id: 'projects', title: 'Karya Terbaik', iconUrl: ICONS_3D.books, content: <ProjectsContent /> },
  { id: 'certification', title: 'Sertifikasi', iconUrl: ICONS_3D.certification, content: <CertificationContent /> },
  { id: 'contact', title: 'Hubungi Saya', iconUrl: ICONS_3D.contact, content: <ContactContent /> }
];

export default function App() {
  // STATE UTAMA
  const [isBooting, setIsBooting] = useState(true);
  const [openWindows, setOpenWindows] = useState([]);
  const [activeWindow, setActiveWindow] = useState(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [time, setTime] = useState(new Date());
  const [dragInfo, setDragInfo] = useState({ id: null, offsetX: 0, offsetY: 0 });
  const [desktopIcons, setDesktopIcons] = useState(() =>
    APPS.map((app, index) => {
      // Menyusun baris ikon desktop (grid layout rata vertikal)
      const iconsPerRow = 4;
      const col = index % iconsPerRow;
      const row = Math.floor(index / iconsPerRow);
      return {
        ...app,
        position: { x: 30 + col * 120, y: 30 + row * 120 }
      };
    })
  );
  const [dragIconInfo, setDragIconInfo] = useState({ id: null, offsetX: 0, offsetY: 0, startX: 0, startY: 0, isDragging: false });

  // Efek Booting & Pemeliharaan Jam
  useEffect(() => {
    // Inject Tailwind CDN secara otomatis (antisipasi jika di komputer lokal belum aktif)
    if (!document.getElementById('tailwind-cdn')) {
      const script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(script);
    }

    // Timer Booting Windows 11 (3 Detik)
    const bootTimer = setTimeout(() => {
      setIsBooting(false);
    }, 3000);

    const clockTimer = setInterval(() => setTime(new Date()), 1000);

    return () => {
      clearTimeout(bootTimer);
      clearInterval(clockTimer);
    };
  }, []);

  const openApp = (appConfig) => {
    const isAppOpen = openWindows.find(w => w.id === appConfig.id);
    if (!isAppOpen) {
      const windowWidth = Math.min(850, window.innerWidth * 0.9);
      const windowHeight = Math.min(650, window.innerHeight * 0.85);
      const startX = Math.max(0, (window.innerWidth - windowWidth) / 2) + (openWindows.length * 25);
      const startY = Math.max(0, (window.innerHeight - windowHeight) / 2) + (openWindows.length * 25);

      setOpenWindows([...openWindows, { ...appConfig, isMinimized: false, isMaximized: false, position: { x: startX, y: startY } }]);
    } else {
      setOpenWindows(openWindows.map(w => w.id === appConfig.id ? { ...w, isMinimized: false } : w));
    }
    setActiveWindow(appConfig.id);
    setIsStartOpen(false);
  };

  const closeWindow = (e, id) => {
    e.stopPropagation();
    setOpenWindows(openWindows.filter(w => w.id !== id));
    if (activeWindow === id) setActiveWindow(null);
  };

  const toggleMinimize = (e, id) => {
    e.stopPropagation();
    setOpenWindows(openWindows.map(w => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w));
    if (activeWindow === id) setActiveWindow(null);
  };

  const toggleMaximize = (e, id) => {
    e.stopPropagation();
    setOpenWindows(openWindows.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const bringToFront = (id) => {
    setActiveWindow(id);
    setIsStartOpen(false);
  };

  const handlePointerDown = (e, id) => {
    if (e.target.closest('button')) return;
    if (e.target.hasPointerCapture(e.pointerId)) {
      e.target.releasePointerCapture(e.pointerId);
    }
    const win = openWindows.find(w => w.id === id);
    if (win && !win.isMaximized) {
      setDragInfo({
        id,
        offsetX: e.clientX - (win.position?.x || 0),
        offsetY: e.clientY - (win.position?.y || 0)
      });
      bringToFront(id);
    }
  };

  const handleIconPointerDown = (e, id) => {
    if (e.target.hasPointerCapture(e.pointerId)) {
      e.target.releasePointerCapture(e.pointerId);
    }
    const icon = desktopIcons.find(i => i.id === id);
    if (icon && icon.position) {
      setDragIconInfo({
        id,
        offsetX: e.clientX - icon.position.x,
        offsetY: e.clientY - icon.position.y,
        startX: e.clientX,
        startY: e.clientY,
        isDragging: false
      });
    }
    setIsStartOpen(false);
  };

  const handlePointerMove = (e) => {
    if (dragInfo.id) {
      setOpenWindows(prev => prev.map(win => {
        if (win.id === dragInfo.id) {
          return {
            ...win,
            position: {
              x: e.clientX - dragInfo.offsetX,
              y: e.clientY - dragInfo.offsetY
            }
          };
        }
        return win;
      }));
    } else if (dragIconInfo.id) {
      if (!dragIconInfo.isDragging && (Math.abs(e.clientX - dragIconInfo.startX) > 5 || Math.abs(e.clientY - dragIconInfo.startY) > 5)) {
        setDragIconInfo(prev => ({ ...prev, isDragging: true }));
      }
      setDesktopIcons(prev => prev.map(icon => {
        if (icon.id === dragIconInfo.id) {
          return {
            ...icon,
            position: {
              x: e.clientX - dragIconInfo.offsetX,
              y: e.clientY - dragIconInfo.offsetY
            }
          };
        }
        return icon;
      }));
    }
  };

  const handlePointerUp = () => {
    setDragInfo({ id: null, offsetX: 0, offsetY: 0 });
    setDragIconInfo({ id: null, offsetX: 0, offsetY: 0, startX: 0, startY: 0, isDragging: false });
  };

  // 1. LAYAR ANIMASI BOOTING WINDOWS 11
  if (isBooting) {
    return (
      <div className="w-full h-screen bg-[#000d1a] flex flex-col items-center justify-center select-none text-white font-sans">
        <div className="flex flex-col items-center animate-pulse duration-[2000ms]">
          <img
            src={ICONS_3D.windows}
            alt="Windows 11 Logo"
            className="w-28 h-28 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)] mb-14"
          />
          {/* Spinner Windows Circular Dots */}
          <div className="relative w-10 h-10 animate-spin duration-1000">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full"></span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full opacity-60"></span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full opacity-40"></span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full opacity-80"></span>
          </div>
        </div>
        <div className="absolute bottom-12 text-sm text-gray-400 font-medium tracking-wide">
          Memuat Portofolio Fairuz...
        </div>
      </div>
    );
  }

  // 2. SISTEM OPERASI WINDOWS 11 UTAMA
  return (
    <div
      className="relative w-full h-screen overflow-hidden font-sans select-none bg-cover bg-center"
      style={{
        backgroundColor: '#005a9e',
        backgroundImage: 'url("/Background1.jpg")',
        width: '100vw',
        height: '100vh'
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Desktop Workspace (Tempat Ikon Desktop berada) */}
      <div className="absolute inset-0 z-0" onClick={() => setIsStartOpen(false)}>
        {desktopIcons.map((appItem) => (
          <div
            key={`desktop-${appItem.id}`}
            className="absolute w-24 flex flex-col items-center justify-center gap-2 rounded-md hover:bg-white/20 transition-all cursor-pointer group p-2"
            style={{
              top: `${appItem.position?.y ?? 50}px`,
              left: `${appItem.position?.x ?? 30}px`,
            }}
            onPointerDown={(e) => handleIconPointerDown(e, appItem.id)}
            onClick={(e) => {
              e.stopPropagation();
              if (!dragIconInfo.isDragging) {
                openApp(appItem);
              }
            }}
          >
            <img
              src={appItem.iconUrl}
              alt={appItem.title}
              className={`w-14 h-14 drop-shadow-lg group-hover:scale-110 transition-transform pointer-events-none ${appItem.id === 'about' ? 'rounded-full object-cover border-2 border-white shadow-md' : ''
                }`}
            />
            <span className="text-white text-xs font-semibold text-center drop-shadow-md bg-black/25 px-2 py-0.5 rounded-sm backdrop-blur-sm pointer-events-none">{appItem.title}</span>
          </div>
        ))}
      </div>

      {/* Pop-up Windows Manager (Window Aktif) */}
      {openWindows.map((win) => {
        if (win.isMinimized) return null;
        const isActive = activeWindow === win.id;

        return (
          <div
            key={`window-${win.id}`}
            onClick={() => bringToFront(win.id)}
            style={{
              top: win.isMaximized ? 0 : `${win.position?.y ?? 100}px`,
              left: win.isMaximized ? 0 : `${win.position?.x ?? 100}px`,
              width: win.isMaximized ? '100%' : '850px',
              height: win.isMaximized ? 'calc(100% - 3.5rem)' : '650px',
              maxWidth: win.isMaximized ? '100%' : '95vw',
              maxHeight: win.isMaximized ? '100%' : '85vh',
            }}
            className={`absolute flex flex-col bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl shadow-2xl overflow-hidden border border-white/40 dark:border-gray-700/50 ${win.isMaximized ? 'rounded-none' : 'rounded-xl'
              } ${isActive ? 'z-40 ring-1 ring-blue-500/50 shadow-[0_0_50px_rgba(0,0,0,0.35)]' : 'z-30 shadow-[0_0_20px_rgba(0,0,0,0.15)]'} ${dragInfo.id === win.id ? '' : 'transition-all duration-200 ease-in-out'
              }`}
          >
            {/* Window Title Bar */}
            <div
              onPointerDown={(e) => handlePointerDown(e, win.id)}
              className={`h-12 flex justify-between items-center px-4 shrink-0 cursor-move transition-colors ${isActive ? 'bg-gray-100/90 dark:bg-black/60' : 'bg-gray-50/80 dark:bg-black/30'}`}
            >
              <div className="flex items-center gap-3 pointer-events-none">
                <img src={win.iconUrl} alt="icon" className="w-5 h-5 drop-shadow-sm" />
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{win.title}</span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={(e) => toggleMinimize(e, win.id)} className="w-10 h-8 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400">
                  <Minus size={16} />
                </button>
                <button onClick={(e) => toggleMaximize(e, win.id)} className="w-10 h-8 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400">
                  <Square size={14} />
                </button>
                <button onClick={(e) => closeWindow(e, win.id)} className="w-10 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors text-gray-600 dark:text-gray-400">
                  <X size={16} />
                </button>
              </div>
            </div>
            {/* Window Content */}
            <div className="flex-1 overflow-auto bg-white/95 dark:bg-gray-900/95">
              {win.content}
            </div>
          </div>
        );
      })}

      {/* Windows 11 Start Menu */}
      {isStartOpen && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] h-[600px] bg-white/80 dark:bg-gray-900/80 backdrop-blur-3xl rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 flex flex-col z-50 animate-in slide-in-from-bottom-10 fade-in duration-200">
          <div className="p-8 flex-1">
            <div className="relative mb-8 shadow-sm rounded-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Ketik di sini untuk mencari..." className="w-full h-12 bg-gray-100/80 dark:bg-gray-800/80 rounded-full pl-12 pr-4 outline-none border border-transparent focus:border-blue-500/50 focus:bg-white transition-all dark:text-white" />
            </div>

            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800 dark:text-white">Disematkan</h3>
              <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium">Semua aplikasi <ChevronRight size={12} className="inline" /></button>
            </div>

            <div className="grid grid-cols-5 gap-4 mb-8">
              {APPS.map((appItem) => (
                <div key={`start-${appItem.id}`} onClick={() => openApp(appItem)} className="flex flex-col items-center gap-2 p-2 hover:bg-white dark:hover:bg-white/10 rounded-lg cursor-pointer transition-all shadow-sm hover:shadow-md">
                  <img src={appItem.iconUrl} alt={appItem.title} className="w-10 h-11 drop-shadow-md" />
                  <span className="text-xs text-gray-700 dark:text-gray-300 text-center truncate w-full font-medium">{appItem.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-16 bg-gray-100/80 dark:bg-gray-800/80 border-t border-gray-200 dark:border-white/10 rounded-b-2xl flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <img src={ICONS_3D.user} alt="User" className="w-8 h-8 rounded-full border shadow-sm bg-white" />
              <span className="text-sm font-semibold text-gray-800 dark:text-white">Fairuz Addailamy Harits</span>
            </div>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/10 rounded-md transition-colors text-gray-700 dark:text-gray-300">
              <Power size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Windows 11 Taskbar with Glassmorphism */}
      <div className="absolute bottom-0 left-0 right-0 h-14 bg-white/30 dark:bg-black/40 backdrop-blur-2xl border-t border-white/40 dark:border-white/10 shadow-[0_-4px_30px_rgba(0,0,0,0.15)] flex items-center justify-between px-4 z-50">
        <div className="flex-1 flex justify-center items-center gap-2">

          {/* 3D Windows Start Button */}
          <button
            onClick={() => setIsStartOpen(!isStartOpen)}
            className={`w-11 h-11 rounded-md flex items-center justify-center hover:bg-white/40 dark:hover:bg-white/10 transition-all hover:scale-105 active:scale-95 ${isStartOpen ? 'bg-white/40 dark:bg-white/10 shadow-inner' : ''}`}
          >
            <img src={ICONS_3D.windows} alt="Start" className="w-7 h-7 drop-shadow-md" />
          </button>

          {/* Open Apps in Taskbar */}
          {openWindows.map(win => {
            const isActive = activeWindow === win.id;
            return (
              <button
                key={`taskbar-${win.id}`}
                onClick={() => {
                  if (isActive) {
                    toggleMinimize({ stopPropagation: () => { } }, win.id);
                  } else {
                    bringToFront(win.id);
                    setOpenWindows(openWindows.map(w => w.id === win.id ? { ...w, isMinimized: false } : w));
                  }
                }}
                className={`w-11 h-11 flex items-center justify-center rounded-md transition-all relative group ${isActive ? 'bg-white/40 dark:bg-white/10 shadow-inner' : 'hover:bg-white/30 dark:hover:bg-white/5'
                  }`}
              >
                <img src={win.iconUrl} alt="icon" className={`w-6 h-6 drop-shadow-md transition-transform ${isActive ? '' : 'group-hover:-translate-y-1'}`} />

                {/* Active Indicator line */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-blue-600 dark:bg-blue-400 rounded-t-sm transition-all duration-300 ${isActive ? 'w-5' : 'w-2 bg-gray-500/50 dark:bg-gray-400/50'
                  }`}></div>
              </button>
            )
          })}
        </div>

        {/* System Tray (WiFi, Battery, Time) */}
        <div className="flex items-center gap-3 text-slate-800 dark:text-gray-200 font-semibold drop-shadow-sm">
          <div className="hidden md:flex items-center gap-3 hover:bg-white/40 dark:hover:bg-white/10 p-2 rounded-md cursor-pointer transition-colors">
            <Wifi size={18} strokeWidth={2.5} className="text-slate-800 dark:text-gray-200" />
            <Battery size={18} strokeWidth={2.5} className="text-slate-800 dark:text-gray-200" />
          </div>
          <div className="text-xs text-right hover:bg-white/40 dark:hover:bg-white/10 p-2 rounded-md cursor-pointer transition-colors leading-tight">
            <div>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            <div>{time.toLocaleDateString('id-ID')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}