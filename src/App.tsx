/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Activity, Brain, Gamepad2, Menu, X, Rocket, Shield, Users, Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

// --- TypeScript Definitions for A-Frame ---
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any;
      'a-assets': any;
      'a-sky': any;
      'a-light': any;
      'a-entity': any;
      'a-camera': any;
      'a-cursor': any;
      'a-sphere': any;
      'a-box': any;
      'a-plane': any;
      'a-ring': any;
      'a-text': any;
      'a-cylinder': any;
      'a-cone': any;
      'a-grid': any;
    }
  }
}

// --- Sub-Components ---

const Home = ({ onNavigate }: { onNavigate: (page: string) => void, key?: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="w-full"
  >
    <section className="relative pt-32 pb-20 px-6 md:px-12 min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-dark via-transparent to-navy-dark" />
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] mb-6 text-glow">
          Pemulihan Motorik yang{" "}
          <span className="text-electric-blue inline-block">Efisien & Terjangkau</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
          Solusi terapi berbasis VR dan AI untuk penyandang disabilitas yang dapat dilakukan di mana saja.
        </p>
        <button 
          onClick={() => onNavigate("program")}
          className="relative group cursor-pointer"
        >
          <div className="absolute -inset-1 bg-electric-blue rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse-glow" />
          <div className="relative px-12 py-5 bg-electric-blue text-navy-dark font-bold text-lg rounded-full tracking-[0.2em] transition-all hover:scale-105 active:scale-95 uppercase">
            Masuk ke Ruang Terapi
          </div>
        </button>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-electric-blue/40"
      >
        <div className="w-6 h-10 border-2 border-electric-blue/40 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-electric-blue/40 rounded-full" />
        </div>
      </motion.div>
    </section>

    <section className="py-24 px-6 md:px-12 bg-navy-dark/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Activity />} 
          title="Efisiensi Biaya" 
          desc="Mengurangi biaya terapi fisik hingga 80% dengan teknologi rumahan yang mudah digunakan tanpa peralatan mahal." 
        />
        <FeatureCard 
          icon={<Brain />} 
          title="AI-Guided" 
          desc="Instruksi langsung dan deteksi gerakan akurat dari Google Gemini AI untuk memastikan latihan Anda aman dan efektif." 
        />
        <FeatureCard 
          icon={<Gamepad2 />} 
          title="Gamifikasi" 
          desc="Mengubah latihan fisik yang membosankan menjadi petualangan 3D Imersif. Mainkan level menarik sambil meningkatkan kesehatan Anda." 
        />
      </div>
    </section>
  </motion.div>
);

const Inspiration = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
  >
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 text-glow">Latar Belakang Inovasi</h2>
      <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">Dari empati menjadi aksi. Temukan alasan mengapa V-Therapy diciptakan untuk merevolusi dunia fisioterapi.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
      <div className="order-2 lg:order-1">
        <h3 className="text-3xl font-bold font-display mb-6 text-electric-blue">Kesenjangan dalam Akses Kesehatan</h3>
        <p className="text-white/70 leading-relaxed mb-6 italic border-l-4 border-electric-blue/30 pl-6 py-2">
          "Banyak penyandang disabilitas di daerah terpencil terpaksa menghentikan terapi mereka karena hambatan biaya transportasi dan biaya sesi klinik yang mahal."
        </p>
        <p className="text-white/70 leading-relaxed mb-8">
          Ide V-Therapy lahir dari pengamatan langsung terhadap tantangan rehabilitasi tradisional. Pasien sering kali merasa jenuh dengan gerakan repetitif, sementara biaya yang tinggi membuat pemulihan jangka panjang menjadi beban finansial. 
        </p>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass p-4 rounded-xl">
            <p className="text-3xl font-bold text-electric-blue mb-1">80%</p>
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Penurunan Biaya</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <p className="text-3xl font-bold text-electric-blue mb-1">3x</p>
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Lebih Menarik</p>
          </div>
        </div>
      </div>
      <div className="order-1 lg:order-2 glass rounded-3xl overflow-hidden shadow-2xl shadow-electric-blue/10">
        <img 
          src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2078&auto=format&fit=crop" 
          alt="Innovation illustration" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="glass-card hover:bg-white/5 transition-colors group">
        <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center text-electric-blue mb-6 group-hover:scale-110 transition-transform">
          <Rocket size={24} />
        </div>
        <h4 className="text-xl font-bold mb-4 font-display">Misi Inklusi</h4>
        <p className="text-sm text-white/60 leading-relaxed">Menciptakan dunia di mana hambatan fisik tidak lagi menjadi hambatan untuk hidup mandiri dan aktif.</p>
      </div>
      <div className="glass-card hover:bg-white/5 transition-colors group">
        <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center text-electric-blue mb-6 group-hover:scale-110 transition-transform">
          <Brain size={24} />
        </div>
        <h4 className="text-xl font-bold mb-4 font-display">Teknologi Berbasis Data</h4>
        <p className="text-sm text-white/60 leading-relaxed">Menggunakan AI untuk memberikan laporan kemajuan yang objektif bagi dokter dan keluarga pasien.</p>
      </div>
      <div className="glass-card hover:bg-white/5 transition-colors group">
        <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center text-electric-blue mb-6 group-hover:scale-110 transition-transform">
          <Users size={24} />
        </div>
        <h4 className="text-xl font-bold mb-4 font-display">Kesehatan Mental</h4>
        <p className="text-sm text-white/60 leading-relaxed">Lingkungan VR yang menenangkan membantu mengurangi tingkat depresi selama proses pemulihan fisik.</p>
      </div>
    </div>
  </motion.div>
);

const Technology = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
  >
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 text-glow">Teknologi Masa Depan</h2>
      <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">Bagaimana kami menggabungkan kecerdasan buatan, sensor biomekanik, dan realitas virtual untuk hasil pemulihan maksimal.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
      <div className="glass-card">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-electric-blue/20 rounded-lg text-electric-blue"><Brain /></div>
          <h3 className="text-2xl font-bold font-display">Integrasi Gemini AI</h3>
        </div>
        <p className="text-white/70 leading-relaxed mb-6">
          V-Therapy menggunakan model Gemini AI tercanggih untuk menganalisis data sensorik dari perangkat VR Anda secara real-time. Sistem kami mendeteksi deviasi mikroskopis pada sudut sendi dan memberikan koreksi suara instan.
        </p>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 text-white/60"><Shield className="w-5 h-5 text-electric-blue" /> Deteksi postur berbahaya secara real-time</li>
          <li className="flex items-center gap-3 text-white/60"><Shield className="w-5 h-5 text-electric-blue" /> Rencana latihan dinamis berdasarkan progres</li>
          <li className="flex items-center gap-3 text-white/60"><Shield className="w-5 h-5 text-electric-blue" /> Laporan kemajuan biomekanik otomatis</li>
        </ul>
      </div>
      <div className="glass aspect-video rounded-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1478479474719-173d1000538a?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center brightness-50 group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-electric-blue rounded-full flex items-center justify-center btn-glow animate-pulse">
            <Activity className="text-navy-dark w-10 h-10" />
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Programs = ({ onStartVR }: { onStartVR: (programId: string) => void, key?: string }) => {
  const [selectedProgram, setSelectedProgram] = useState<null | typeof programsData[0]>(null);

  const programsData = [
    {
      id: "neuro",
      icon: <Activity className="text-electric-blue" />,
      title: "Neuro-Rehab VR",
      category: "Neurologi",
      desc: "Lingkungan simulasi untuk pasien pasca-stroke atau Parkinson. Melatih koneksi saraf motorik melalui tugas kognitif dan fisik yang terukur.",
      details: {
        difficulty: "Sedang",
        duration: "4 - 12 Minggu",
        focus: ["Koordinasi Bilateral", "Keseimbangan Statis", "Reorganisasi Saraf"],
        modules: ["Latihan Menggenggam Virtual", "Navigasi Ruang 3D", "Sinkronisasi Ritme"]
      }
    },
    {
      id: "ortho",
      icon: <Shield className="text-electric-blue" />,
      title: "Ortho-Recovery",
      category: "Ortopedi",
      desc: "Latihan pasca-operasi untuk lutut, bahu, dan pinggul. Memperluas jangkauan gerak (ROM) dengan panduan sudut sendi real-time.",
      details: {
        difficulty: "Tinggi",
        duration: "8 - 16 Minggu",
        focus: ["Penguatan Muskuloskeletal", "Mobilitas Sendi", "Manajemen Nyeri"],
        modules: ["Ekstensi Lutut Terpandu", "Fleksi Bahu 180 Derajat", "Rotasi Pinggul Stabil"]
      }
    },
    {
      id: "aging",
      icon: <Users className="text-electric-blue" />,
      title: "Active Aging",
      category: "Geriatri",
      desc: "Meningkatkan keseimbangan dan koordinasi untuk lansia. Mencegah risiko jatuh dengan stimulasi proprioseptif dalam dunia virtual.",
      details: {
        difficulty: "Rendah",
        duration: "Berkelanjutan",
        focus: ["Pencegahan Jatuh", "Kemandirian Gerak", "Kesehatan Kognitif"],
        modules: ["Jalan Santai di Taman Virtual", "Latihan Refleks Ringan", "Meditasi Visual Imersif"]
      }
    },
    {
      id: "pedi",
      icon: <Gamepad2 className="text-electric-blue" />,
      title: "Pediatric Quest",
      category: "Anak-anak",
      desc: "Mengubah fisioterapi menjadi petualangan epik bagi anak-anak. Mengumpulkan koin membantu perkembangan motorik tanpa beban mental.",
      details: {
        difficulty: "Adaptif",
        duration: "Bervariasi",
        focus: ["Motorik Kasar", "Atensi & Fokus", "Motivasi Intrinsik"],
        modules: ["Petualangan Hutan Ajaib", "Latihan Lompat Galaksi", "Tarian Robot AI"]
      }
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 text-glow">Program Terapi</h2>
        <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">Pilih modul latihan yang dirancang khusus untuk kebutuhan spesifik Anda oleh para ahli medis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {programsData.map((prog) => (
          <ProgramCard 
            key={prog.id}
            icon={prog.icon}
            title={prog.title}
            category={prog.category}
            desc={prog.desc}
            onLearnMore={() => setSelectedProgram(prog)}
          />
        ))}
      </div>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 md:p-10 bg-navy-dark/90 backdrop-blur-xl overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass max-w-2xl w-full rounded-3xl overflow-hidden relative my-auto"
            >
              <button 
                onClick={() => setSelectedProgram(null)}
                className="absolute top-6 right-6 z-20 text-white/40 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all cursor-pointer"
              >
                <X size={24} />
              </button>

              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-electric-blue/10 rounded-2xl text-electric-blue">
                    {selectedProgram.icon}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-electric-blue uppercase tracking-widest">{selectedProgram.category}</span>
                    <h3 className="text-3xl font-bold font-display">{selectedProgram.title}</h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Kesulitan</p>
                    <p className="font-semibold text-electric-blue">{selectedProgram.details.difficulty}</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Estimasi Durasi</p>
                    <p className="font-semibold text-electric-blue">{selectedProgram.details.duration}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Activity size={14} className="text-electric-blue" />
                      Fokus Utama
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProgram.details.focus.map(item => (
                        <span key={item} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/60 border border-white/10">{item}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Gamepad2 size={14} className="text-electric-blue" />
                      Kurikulum Modul
                    </h4>
                    <ul className="space-y-2">
                      {selectedProgram.details.modules.map(item => (
                        <li key={item} className="text-sm text-white/60 flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button 
                  onClick={() => onStartVR(selectedProgram.id)}
                  className="w-full mt-10 py-4 bg-electric-blue text-navy-dark font-bold rounded-xl hover:scale-105 active:scale-95 transition-all text-glow uppercase tracking-[0.2em] cursor-pointer"
                >
                  Masuk ke Ruang Terapi
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ProgramCard = ({ icon, title, category, desc, onLearnMore }: { icon: ReactNode, title: string, category: string, desc: string, onLearnMore: () => void }) => (
  <div className="glass-card group overflow-hidden relative h-full">
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
      <div className="w-24 h-24">{icon}</div>
    </div>
    <div className="relative z-10 flex flex-col h-full">
      <span className="text-xs font-bold text-electric-blue uppercase tracking-[0.2em] mb-2 block">{category}</span>
      <h3 className="text-2xl font-bold font-display mb-4 flex items-center gap-3">
        {title}
      </h3>
      <p className="text-white/60 leading-relaxed mb-8 flex-grow">{desc}</p>
      <button 
        onClick={onLearnMore}
        className="text-sm font-bold text-white border-b-2 border-electric-blue pb-1 hover:text-electric-blue transition-colors cursor-pointer uppercase tracking-widest self-start"
      >
        Pelajari Modul
      </button>
    </div>
  </div>
);

const Contact = (_props: { key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    className="pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto"
  >
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 text-glow">Hubungi Kami</h2>
      <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">Siap memulai perjalanan pemulihan Anda? Tim kami ada di sini untuk mendampingi setiap langkah Anda.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="md:col-span-1 space-y-8">
        <ContactInfo icon={<Mail />} title="Email" detail="support@vtherapy.ai" />
        <ContactInfo icon={<Phone />} title="Telepon" detail="+62 812-3456-7890" />
        <ContactInfo icon={<MapPin />} title="Lokasi" detail="Jakarta Future Lab, Indonesia" />
      </div>

      <div className="md:col-span-2 glass-card">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-white/40 uppercase tracking-widest pl-1 font-semibold">Nama Lengkap</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-electric-blue/50 focus:bg-white/10 transition-all" placeholder="Nama Anda..." />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-white/40 uppercase tracking-widest pl-1 font-semibold">Email</label>
              <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-electric-blue/50 focus:bg-white/10 transition-all" placeholder="email@domain.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-white/40 uppercase tracking-widest pl-1 font-semibold">Pesan</label>
            <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-electric-blue/50 focus:bg-white/10 transition-all resize-none" placeholder="Ceritakan kondisi atau pertanyaan Anda..." />
          </div>
          <button className="w-full py-5 bg-electric-blue text-navy-dark font-bold rounded-xl hover:scale-[1.02] active:scale-95 transition-all text-glow tracking-widest uppercase text-lg cursor-pointer">
            KIRIM PESAN SEKARANG
          </button>
        </form>
      </div>
    </div>
  </motion.div>
);

// --- Shared Elements ---

const FeatureCard = ({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) => (
  <motion.div whileHover={{ y: -10 }} className="glass-card group h-full">
    <div className="w-14 h-14 rounded-xl bg-electric-blue/10 flex items-center justify-center mb-6 text-electric-blue group-hover:bg-electric-blue/20 transition-colors">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 font-display">{title}</h3>
    <p className="text-white/60 leading-relaxed">{desc}</p>
  </motion.div>
);

const ContactInfo = ({ icon, title, detail }: { icon: ReactNode, title: string, detail: string }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-electric-blue group-hover:bg-electric-blue/20 transition-colors">
      {icon}
    </div>
    <div>
      <h4 className="text-xs text-white/40 uppercase tracking-widest leading-none mb-1 font-bold">{title}</h4>
      <p className="font-semibold text-white/80">{detail}</p>
    </div>
  </div>
);

// --- VR Components ---

const VRScene = ({ programId, onExit }: { programId: string, onExit: () => void }) => {
  const [feedback, setFeedback] = useState("Memulai sinkronisasi AI...");
  const [score, setScore] = useState(0);

  useEffect(() => {
    const messages = {
      neuro: ["Fokus pada titik cahaya", "Gerakan halus terdeteksi", "Saraf motorik sinkron", "Sempurna, teruskan!"],
      ortho: ["Jaga sudut sendi", "Rentang gerak membaik", "Deteksi ketegangan minim", "Stabilkan posisi"],
      aging: ["Langkah stabil", "Postur tubuh tegak", "Bernapas dengan teratur", "Nikmati pemandangan"],
      pedi: ["Koin yang bagus!", "Lompat lebih tinggi!", "Hampir sampai di puncak!", "Kamu luar biasa!"]
    };
    
    const interval = setInterval(() => {
      const pool = messages[programId as keyof typeof messages] || ["Latihan sedang berlangsung"];
      setFeedback(pool[Math.floor(Math.random() * pool.length)]);
      setScore(prev => prev + Math.floor(Math.random() * 10) + 5);
    }, 4000);

    return () => clearInterval(interval);
  }, [programId]);

  return (
    <div className="fixed inset-0 z-[200] bg-black">
      {/* HUD - 2D Overlay on top of VR */}
      <div className="absolute top-6 left-6 z-[210] flex flex-col gap-4 pointer-events-none w-full max-w-[300px]">
        <div className="glass p-4 rounded-xl border-l-4 border-electric-blue">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-electric-blue animate-pulse" />
            <p className="text-[10px] text-electric-blue uppercase font-bold tracking-widest">Terapis AI: Gemini Live</p>
          </div>
          <p className="text-sm font-medium text-white/90 italic">"{feedback}"</p>
        </div>

        <div className="glass p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Total Skor</p>
            <p className="text-xl font-bold font-display text-electric-blue">{score.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Status</p>
            <p className="text-sm font-bold text-green-400">OPTIMAL</p>
          </div>
        </div>

        {programId === 'ortho' && (
          <div className="glass p-4 rounded-xl">
            <div className="flex justify-between items-end mb-2">
              <p className="text-[10px] text-electric-blue uppercase font-bold tracking-widest leading-none">Range of Motion</p>
              <span className="text-xs font-bold">114.5°</span>
            </div>
            <div className="relative h-20 flex items-end justify-center gap-1">
              {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                <div 
                  key={i} 
                  className="w-full bg-electric-blue/30 rounded-t-sm animate-bounce" 
                  style={{ height: `${h}%`, animationDelay: `${i * 0.1}s`, animationDuration: '1.5s' }} 
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={onExit}
        className="absolute top-6 right-6 z-[210] px-8 py-3 glass rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-all hover:scale-105 active:scale-95 cursor-pointer border-white/20"
      >
        Keluar Sesi
      </button>

      {/* A-Frame Scene */}
      <a-scene embedded className="w-full h-full">
        <a-assets>
          {/* Sounds using creative commons placeholders */}
          <audio id="bgm-neuro" src="https://cdn.pixabay.com/download/audio/2022/02/22/audio_d0c6ff1bab.mp3?filename=lofi-study-112191.mp3" preload="auto" loop></audio>
          <audio id="bgm-pedi" src="https://cdn.pixabay.com/download/audio/2021/11/23/audio_03433a0dd9.mp3?filename=game-music-7408.mp3" preload="auto" loop></audio>
          <audio id="click-sfx" src="https://cdn.aframe.io/360-image-gallery-boilerplate/audio/click.ogg" preload="auto"></audio>
        </a-assets>

        {/* Global Camera Setup */}
        <a-entity position="0 1.6 0">
          <a-camera look-controls wasd-controls="false">
            <a-cursor
              id="cursor"
              animation__click="property: scale; startEvents: click; from: 0.1 0.1 0.1; to: 1 1 1; dur: 150"
              animation__fusing="property: fusing; startEvents: fusing; from: 1 1 1; to: 0.1 0.1 0.1; dur: 1500"
              raycaster="objects: .collidable"
              color="#64ffda"
            ></a-cursor>
          </a-camera>
        </a-entity>

        {/* Ambient Music */}
        {programId === 'neuro' && <a-sound src="#bgm-neuro" autoplay="true" loop="true" volume="0.5"></a-sound>}
        {programId === 'pedi' && <a-sound src="#bgm-pedi" autoplay="true" loop="true" volume="0.4"></a-sound>}

        {/* Environment - NEURO */}
        {programId === 'neuro' && (
          <a-entity>
            <a-sky color="#040b16"></a-sky>
            <a-light type="ambient" color="#111"></a-light>
            <a-light type="point" intensity="1.5" position="0 5 0" color="#64ffda"></a-light>
            
            {/* Particle Dust Simulation */}
            <a-entity position="0 2 -5">
              {[...Array(15)].map((_, i) => (
                <a-sphere
                  key={i}
                  position={`${(Math.sin(i) * 5)} ${Math.cos(i * 2) * 2} ${Math.cos(i) * 5}`}
                  radius="0.03"
                  color="#64ffda"
                  opacity="0.4"
                  animation={`property: position; to: ${Math.sin(i) * 5.2} ${Math.cos(i * 2) * 2.2} ${Math.cos(i) * 5.2}; dur: 3000; dir: alternate; loop: true`}
                ></a-sphere>
              ))}
            </a-entity>

            {/* Floating Interactable Nodes */}
            <a-entity position="0 1.5 -3">
              {[0, 1, 2, 3].map((i) => (
                <a-entity 
                  key={i}
                  position={`${(i - 1.5) * 1.5} ${Math.sin(i) * 0.5} 0`}
                  animation={`property: position; to: ${(i - 1.5) * 1.5} ${Math.sin(i) * 0.5 + 0.3} 0; dur: ${2000 + i * 500}; dir: alternate; loop: true; easing: easeInOutSine`}
                >
                  <a-sphere 
                    className="collidable"
                    radius="0.4"
                    color="#64ffda"
                    opacity="0.6"
                    material="emissive: #64ffda; emissiveIntensity: 0.5"
                    sound="on: click; src: #click-sfx"
                  >
                    <a-ring color="#64ffda" radius-inner="0.45" radius-outer="0.5" rotation="90 0 0" opacity="0.2"></a-ring>
                  </a-sphere>
                </a-entity>
              ))}
            </a-entity>
          </a-entity>
        )}

        {/* Environment - ORTHO */}
        {programId === 'ortho' && (
          <a-entity>
            <a-sky color="#050505"></a-sky>
            {/* Holographic Floor */}
            <a-plane position="0 0 0" rotation="-90 0 0" width="20" height="20" material="src: url(https://cdn.aframe.io/a-grid/images/grid.png); repeat: 20 20; transparent: true; opacity: 0.1; color: #64ffda"></a-plane>
            
            {/* High-tech scanner effect */}
            <a-entity position="0 0.1 0" animation="property: rotation; to: 0 360 0; dur: 10000; loop: true; easing: linear">
              <a-ring color="#64ffda" radius-inner="4.9" radius-outer="5" rotation="-90 0 0" opacity="0.3"></a-ring>
            </a-entity>

            <a-entity position="0 1.5 -4">
              <a-text value="SINKRONISASI SENDI" align="center" position="0 1.8 0" color="#64ffda" scale="0.8 0.8 0.8"></a-text>
              <a-box 
                className="collidable"
                width="1.2" height="1.2" depth="1.2" 
                material="wireframe: true; color: #64ffda; opacity: 0.4"
                animation="property: rotation; to: 360 360 360; dur: 8000; loop: true; easing: linear"
                sound="on: click; src: #click-sfx"
              >
                <a-sphere radius="0.4" color="#64ffda" material="emissive: #64ffda; emissiveIntensity: 1"></a-sphere>
              </a-box>
            </a-entity>
          </a-entity>
        )}

        {/* Environment - AGING */}
        {programId === 'aging' && (
          <a-entity>
            <a-sky color="#87CEEB"></a-sky>
            <a-light type="ambient" color="#fff" intensity="0.6"></a-light>
            <a-light type="directional" position="-1 2 1" intensity="0.8"></a-light>
            
            <a-plane position="0 0 0" rotation="-90 0 0" width="100" height="100" color="#2d5a27"></a-plane>
            <a-entity position="0 0.02 -15" rotation="-90 0 0">
              <a-plane width="3" height="30" color="#fff" opacity="0.1"></a-plane>
              <a-plane width="0.1" height="30" position="-1.5 0 0" color="#64ffda" opacity="0.5"></a-plane>
              <a-plane width="0.1" height="30" position="1.5 0 0" color="#64ffda" opacity="0.5"></a-plane>
            </a-entity>

            {/* Stylized Trees */}
            {[...Array(12)].map((_, i) => (
              <a-entity key={i} position={`${(Math.sin(i) * 15)} 0 ${-10 - i * 5}`}>
                <a-cylinder radius="0.4" height="2" color="#4d3319" position="0 1 0"></a-cylinder>
                <a-sphere radius="1.5" color="#2d5a27" position="0 2.5 0" opacity="0.9"></a-sphere>
              </a-entity>
            ))}
          </a-entity>
        )}

        {/* Environment - PEDIATRIC */}
        {programId === 'pedi' && (
          <a-entity>
            <a-sky color="#ff6b6b"></a-sky>
            <a-plane position="0 0 0" rotation="-90 0 0" width="100" height="100" color="#4ecdc4"></a-plane>

            {/* Floating Candy/Toy Objects */}
            {[...Array(6)].map((_, i) => (
              <a-entity key={i} position={`${Math.sin(i) * 5} ${2 + Math.cos(i)} ${-5 - i * 3}`}>
                <a-cylinder
                  className="collidable"
                  radius="0.5" height="0.1" rotation="90 0 0"
                  color="#ffe66d"
                  animation="property: rotation; to: 90 360 0; dur: 2000; loop: true; easing: linear"
                  sound="on: click; src: #click-sfx"
                >
                  <a-text value="+" align="center" color="#fff" position="0 0 0.06" scale="0.8 0.8 0.8"></a-text>
                </a-cylinder>
              </a-entity>
            ))}
            
            <a-entity position="0 8 -20" animation="property: position; to: 10 8 -20; dur: 30000; dir: alternate; loop: true">
              <a-sphere radius="3" color="#fff"></a-sphere>
              <a-sphere position="-2 -1 0" radius="2" color="#fff"></a-sphere>
              <a-sphere position="2 -1 0" radius="2" color="#fff"></a-sphere>
            </a-entity>
          </a-entity>
        )}

      </a-scene>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [currentPage, setCurrentPage] = useState("beranda");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeVR, setActiveVR] = useState<string | null>(null);

  const navLinks = [
    { id: "beranda", label: "Beranda" },
    { id: "visi", label: "Visi" },
    { id: "teknologi", label: "Teknologi" },
    { id: "program", label: "Program" },
    { id: "kontak", label: "Kontak" }
  ];

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen selection:bg-electric-blue selection:text-navy-dark pb-10">
      {/* VR Scene Overlay */}
      <AnimatePresence>
        {activeVR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <VRScene programId={activeVR} onExit={() => setActiveVR(null)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 py-4 px-6 md:px-12 flex items-center justify-between">
        <div 
          onClick={() => handleNavigate("beranda")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-electric-blue flex items-center justify-center btn-glow transition-transform group-hover:scale-110">
            <Activity className="text-navy-dark w-6 h-6" />
          </div>
          <span className="text-2xl font-bold font-display tracking-tight text-white">
            V-Therapy<span className="text-electric-blue">:</span> <span className="font-light opacity-80">Mobility</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wider uppercase">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              className={`transition-all hover:text-electric-blue cursor-pointer focus:outline-none ${
                currentPage === link.id ? "text-electric-blue scale-105" : "text-white opacity-70 hover:opacity-100"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-40 glass backdrop-blur-3xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`text-3xl font-bold hover:text-electric-blue transition-colors ${
                  currentPage === link.id ? "text-electric-blue" : "text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentPage === "beranda" && <Home key="home" onNavigate={handleNavigate} />}
          {currentPage === "visi" && <Inspiration key="vision" />}
          {currentPage === "teknologi" && <Technology key="tech" />}
          {currentPage === "program" && (
            <Programs 
              key="prog" 
              onStartVR={(id) => {
                setActiveVR(id);
              }} 
            />
          )}
          {currentPage === "kontak" && <Contact key="contact" />}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 px-6 md:px-12 border-t border-white/5 text-center text-white/40 text-xs">
        <div className="flex justify-center gap-8 mb-8">
          <MessageSquare className="w-5 h-5 hover:text-electric-blue cursor-pointer transition-colors" />
          <Rocket className="w-5 h-5 hover:text-electric-blue cursor-pointer transition-colors" />
          <Shield className="w-5 h-5 hover:text-electric-blue cursor-pointer transition-colors" />
        </div>
        <p className="tracking-widest uppercase opacity-60">&copy; 2026 V-Therapy: Mobility. Solusi Masa Depan Kesehatan Digital.</p>
      </footer>
    </div>
  );
}

