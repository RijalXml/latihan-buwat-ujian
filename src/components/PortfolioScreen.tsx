import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioScreenProps {
  onBackToQuiz: () => void;
}

type SkillCategory = 'all' | 'frontend' | 'systems' | 'editorial';

interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  summary: string;
  focus: string;
}

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  details: string;
  stack: string[];
  imageUrl?: string;
  imageAlt?: string;
  isLiveQuiz?: boolean;
}

const SKILLS: SkillItem[] = [
  {
    name: 'React & TypeScript Architecture',
    category: 'frontend',
    summary: 'Aplikasi web single-page modular dengan tipe data ketat dan performa tinggi.',
    focus: 'SPA · Hooks · State',
  },
  {
    name: 'Design Systems & UI Craft',
    category: 'frontend',
    summary: 'Perpaduan Swiss Grid, Apple Glassmorphism, dan aksen Neo-Brutalist yang responsif.',
    focus: 'Tailwind CSS · CSS Tokens',
  },
  {
    name: 'Firebase & Real-Time Data',
    category: 'systems',
    summary: 'Perancangan skema Firestore, sinkronisasi real-time, dan aturan keamanan berbasis rule.',
    focus: 'Firestore · Security Rules',
  },
  {
    name: 'EdTech Quiz & Assessment Logic',
    category: 'systems',
    summary: 'Pengacakan opsi Fisher-Yates, normalisasi jawaban isian, dan pemeringkatan otomatis.',
    focus: 'Algoritma · Validasi',
  },
  {
    name: 'Swiss Typography & Editorial',
    category: 'editorial',
    summary: 'Hierarki tipografi berimbang antara serif akademik dan sans-serif geometris.',
    focus: 'Grid · Proporsi · Ritme',
  },
  {
    name: 'Kurasi Materi Pembelajaran',
    category: 'editorial',
    summary: 'Penyusunan soal evaluasi terstruktur sesuai kisi-kisi SMP/MTs kelas 7.',
    focus: 'Kurikulum · Evaluasi',
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: 'latihan-asas-7',
    index: '01',
    title: 'Latihan ASAS Kelas 7',
    category: 'EdTech Platform · Real-Time',
    year: '2026',
    summary:
      'Platform latihan ujian interaktif SMP/MTs dengan pengacakan opsi otomatis, normalisasi isian singkat, dan papan peringkat Firebase.',
    details:
      'Dirancang untuk membantu siswa kelas 7 berlatih menghadapi Asesmen Sumatif Akhir Semester pada mata pelajaran Al-Qur’an Hadits dan Bahasa Indonesia. Dilengkapi panel admin khusus untuk memantau detail jawaban tiap peserta secara real-time.',
    stack: ['React', 'TypeScript', 'Firebase Firestore', 'Tailwind CSS'],
    imageUrl: '/src/assets/images/portfolio_project_quiz_1796038229665.jpg',
    imageAlt: 'Pratinjau visual antarmuka Latihan ASAS Kelas 7 di atas meja arsitektural gelap',
    isLiveQuiz: true,
  },
  {
    id: 'monograph-editorial',
    index: '02',
    title: 'Aethelgard Monograph System',
    category: 'Swiss Editorial · Web Design',
    year: '2026',
    summary:
      'Sistem publikasi digital bertema arsip akademik dengan pembagian grid 12-kolom dan panel kaca translusen.',
    details:
      'Eksplorasi desain antarmuka yang memadukan keteraturan grid Swiss, nuansa perpustakaan klasik Dark Academia, serta ketegasan batas Neo-Brutalist untuk membaca esai panjang tanpa kelelahan visual.',
    stack: ['Editorial Grid', 'Glassmorphism', 'Motion', 'HTML/CSS'],
    imageUrl: '/src/assets/images/portfolio_project_editorial_1796038230387.jpg',
    imageAlt: 'Buku monograf editorial Swiss dengan lembaran akrilik buram di atas batu obsidian',
  },
  {
    id: 'zen-study-ledger',
    index: '03',
    title: 'Minimal Zen Study Ledger',
    category: 'Productivity · Interface',
    year: '2025',
    summary:
      'Pencatat target belajar harian bebas gangguan dengan fokus pada kejelasan tipografi dan kecepatan akses di ponsel.',
    details:
      'Dibangun dengan pendekatan mobile-first untuk melacak sesi fokus belajar, merangkum catatan penting, dan menjaga konsistensi persiapan ujian dengan antarmuka monokrom yang tenang.',
    stack: ['TypeScript', 'LocalStorage', 'Responsive UI', 'IntersectionObserver'],
  },
];

const EXPERIENCES = [
  {
    period: '2025 — Sekarang',
    role: 'Independent Web Designer & Builder',
    org: 'Studio Mandiri · Indonesia',
    detail:
      'Merancang dan mengembangkan aplikasi edukasi interaktif, sistem kuis real-time berbasis Firebase, serta eksplorasi antarmuka bertema editorial dan brutalist.',
  },
  {
    period: '2024 — 2025',
    role: 'Digital Learning Material Curator',
    org: 'Komunitas Belajar SMP/MTs',
    detail:
      'Menyusun bank soal terstruktur, pembahasan konseptual, dan tata letak bahan ajar digital yang ramah dibaca dari perangkat seluler siswa.',
  },
  {
    period: '2023 — 2024',
    role: 'Frontend Interface Contributor',
    org: 'Proyek Web Eksperimental',
    detail:
      'Membangun komponen antarmuka ringan dengan animasi berbasis GPU (transform & opacity), aksesibilitas kontras tinggi, dan tata letak responsif.',
  },
];

export const PortfolioScreen: React.FC<PortfolioScreenProps> = ({ onBackToQuiz }) => {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const visibleSkills =
    skillFilter === 'all'
      ? SKILLS
      : SKILLS.filter((item) => item.category === skillFilter);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rijalhisyam234@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      setContactError('Mohon lengkapi nama, email, dan pesan Anda sebelum mengirim.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setContactError('Format alamat email belum valid.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Sub-Navigation Bar for Portfolio Sections */}
      <div className="nb-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => scrollToSection('pf-about')}
            className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            01. About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('pf-skills')}
            className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            02. Skills
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('pf-projects')}
            className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            03. Projects
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('pf-experience')}
            className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            04. Experience
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('pf-contact')}
            className="hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            05. Contact
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToQuiz}
          className="nb-btn px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
          style={{
            backgroundColor: 'var(--glass-subtle)',
            color: 'var(--ink)',
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Kembali ke Kuis</span>
        </button>
      </div>

      {/* HERO SECTION (Split-Screen Swiss Editorial + Apple Glass + Dark Academia) */}
      <section aria-labelledby="portfolio-hero-name" className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7 nb-card-elevated p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p
                className="text-xs font-mono-num uppercase tracking-[0.16em]"
                style={{ color: 'var(--accent-brass)' }}
              >
                Personal Monograph · Vol. 01
              </p>

              <h1
                id="portfolio-hero-name"
                className="font-sans-ui text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02]"
                style={{ textWrap: 'balance' }}
              >
                Rijal Hisyam
              </h1>

              <p className="font-academy italic text-xl sm:text-2xl leading-snug" style={{ color: 'var(--accent-brass)' }}>
                Crafting calm, structured, and high-contrast digital learning experiences.
              </p>

              <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: 'var(--ink-muted)' }}>
                Perancang dan pengembang web yang memadukan kejernihan Minimal Zen, presisi grid
                Swiss Editorial, lapisan Apple Glass, kedalaman Dark Academia, serta karakter tegas
                Neo-Brutalism dalam produk digital yang fungsional.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('pf-projects')}
                className="nb-btn px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent-brass)',
                  color: 'var(--accent-brass-ink)',
                }}
              >
                <span>Lihat Karya Pilihan</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('pf-contact')}
                className="nb-btn px-5 py-3 text-xs sm:text-sm font-bold whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--glass-subtle)',
                  color: 'var(--ink)',
                }}
              >
                Hubungi Saya
              </button>
            </div>
          </div>

          {/* Right Editorial Atelier Visual */}
          <div className="lg:col-span-5 nb-card overflow-hidden flex flex-col">
            <div className="relative w-full h-64 sm:h-80 lg:h-full min-h-[280px] bg-zinc-900">
              <img
                src="/src/assets/images/portfolio_hero_atelier_1796038230121.jpg"
                alt="Meja kerja minimalis bernuansa Dark Academia dengan lampu kuningan dan buku catatan"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-zinc-100">
                <p className="text-[11px] font-mono-num uppercase tracking-wider opacity-85">
                  Atelier Workspace · 2026
                </p>
                <p className="font-academy text-base font-semibold">
                  Minimal Zen × Swiss Grid × Dark Academia
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Metric Strip below Hero Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="nb-card p-4">
            <span className="block text-[11px] font-mono-num uppercase opacity-75">
              Fokus Utama
            </span>
            <span className="font-academy text-xl sm:text-2xl font-bold block mt-1">
              EdTech &amp; UI
            </span>
          </div>
          <div className="nb-card p-4">
            <span className="block text-[11px] font-mono-num uppercase opacity-75">
              Bahasa Desain
            </span>
            <span className="font-academy text-xl sm:text-2xl font-bold block mt-1 font-mono-num">
              5 Gaya Terpadu
            </span>
          </div>
          <div className="nb-card p-4">
            <span className="block text-[11px] font-mono-num uppercase opacity-75">
              Arsitektur
            </span>
            <span className="font-academy text-xl sm:text-2xl font-bold block mt-1">
              React + Firebase
            </span>
          </div>
          <div className="nb-card p-4">
            <span className="block text-[11px] font-mono-num uppercase opacity-75">
              Ketersediaan
            </span>
            <span className="font-academy text-xl sm:text-2xl font-bold block mt-1">
              Terbuka
            </span>
          </div>
        </div>
      </section>

      <div className="academy-rule" aria-hidden="true" />

      {/* 01. ABOUT ME */}
      <ScrollReveal>
        <section id="pf-about" className="scroll-mt-24 space-y-6" aria-labelledby="about-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="about-heading" className="font-sans-ui text-2xl sm:text-3xl font-extrabold tracking-tight">
              01. About Me
            </h2>
            <span className="font-academy italic text-base" style={{ color: 'var(--accent-brass)' }}>
              Filosofi &amp; Pendekatan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 nb-card p-6 sm:p-7 flex flex-col justify-between">
              <blockquote className="font-academy italic text-xl sm:text-2xl leading-relaxed">
                &ldquo;Desain yang baik bukan sekadar hiasan—ia menenangkan mata, menuntun
                perhatian, dan membuat proses belajar terasa ringan.&rdquo;
              </blockquote>
              <p className="text-xs font-mono-num pt-5 border-t border-current/20 opacity-80">
                Rijal Hisyam · Yogyakarta / Indonesia
              </p>
            </div>

            <div className="md:col-span-7 nb-card p-6 sm:p-7 space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              <p>
                Saya fokus membangun antarmuka web modern yang menggabungkan ketertiban tipografi
                editorial dengan kejelasan interaksi. Dari platform latihan ujian siswa hingga
                sistem desain monokrom, setiap detail dirancang agar cepat diakses di ponsel maupun
                desktop.
              </p>
              <p>
                Pendekatan saya memprioritaskan struktur informasi yang bersih (Minimal Zen &amp;
                Swiss Editorial), kedalaman visual yang halus (Apple Glass &amp; Dark Academia), dan
                kejelasan tombol interaktif melalui batas tegas ala Neo-Brutalism.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* 02. SKILLS */}
      <ScrollReveal>
        <section id="pf-skills" className="scroll-mt-24 space-y-6" aria-labelledby="skills-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 id="skills-heading" className="font-sans-ui text-2xl sm:text-3xl font-extrabold tracking-tight">
              02. Skills &amp; Craft
            </h2>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter keahlian">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'frontend', label: 'Frontend & UI' },
                  { id: 'systems', label: 'Sistem & Data' },
                  { id: 'editorial', label: 'Editorial' },
                ] as const
              ).map((tab) => {
                const active = skillFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillFilter(tab.id)}
                    className="nb-btn px-3.5 py-1.5 text-xs font-bold whitespace-nowrap"
                    style={{
                      backgroundColor: active ? 'var(--accent-brass)' : 'var(--glass-subtle)',
                      color: active ? 'var(--accent-brass-ink)' : 'var(--ink)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSkills.map((skill) => (
              <article
                key={skill.name}
                className="nb-card p-5 flex flex-col justify-between space-y-4 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-mono-num uppercase tracking-wider" style={{ color: 'var(--accent-brass)' }}>
                    {skill.focus}
                  </p>
                  <h3 className="font-sans-ui text-base font-bold leading-snug">{skill.name}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {skill.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* 03. PROJECTS */}
      <ScrollReveal>
        <section id="pf-projects" className="scroll-mt-24 space-y-6" aria-labelledby="projects-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="projects-heading" className="font-sans-ui text-2xl sm:text-3xl font-extrabold tracking-tight">
              03. Selected Projects
            </h2>
            <span className="font-academy italic text-base" style={{ color: 'var(--accent-brass)' }}>
              Klik kartu untuk detail proyek
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="nb-card overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  {project.imageUrl ? (
                    <div className="h-48 w-full overflow-hidden border-b-2 border-[var(--border-ink)] bg-zinc-900">
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-48 w-full border-b-2 border-[var(--border-ink)] p-5 flex flex-col justify-between"
                      style={{ backgroundColor: 'var(--glass-subtle)' }}
                    >
                      <span className="font-mono-num text-xs opacity-70">
                        Archive · {project.index}
                      </span>
                      <p className="font-academy italic text-2xl font-bold leading-tight">
                        {project.title}
                      </p>
                    </div>
                  )}

                  <div className="p-5 space-y-2.5">
                    <p className="text-[11px] font-mono-num opacity-75">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="font-sans-ui text-lg font-extrabold leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="nb-btn px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--glass-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>Detail Proyek</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {project.isLiveQuiz && (
                    <button
                      type="button"
                      onClick={onBackToQuiz}
                      className="nb-btn px-3.5 py-2 text-xs font-bold whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--accent-crimson)',
                        color: 'var(--accent-crimson-ink)',
                      }}
                    >
                      Buka Kuis
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* 04. EXPERIENCE */}
      <ScrollReveal>
        <section id="pf-experience" className="scroll-mt-24 space-y-6" aria-labelledby="experience-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="experience-heading" className="font-sans-ui text-2xl sm:text-3xl font-extrabold tracking-tight">
              04. Experience
            </h2>
            <span className="font-academy italic text-base" style={{ color: 'var(--accent-brass)' }}>
              Kronologi Perjalanan
            </span>
          </div>

          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.role}
                className="nb-card p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="text-xs font-mono-num font-bold" style={{ color: 'var(--accent-brass)' }}>
                    {exp.period}
                  </p>
                  <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {exp.org}
                  </p>
                </div>
                <div className="md:col-span-8 space-y-1.5">
                  <h3 className="font-sans-ui text-base sm:text-lg font-bold">{exp.role}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {exp.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* 05. CONTACT */}
      <ScrollReveal>
        <section id="pf-contact" className="scroll-mt-24 space-y-6" aria-labelledby="contact-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="contact-heading" className="font-sans-ui text-2xl sm:text-3xl font-extrabold tracking-tight">
              05. Contact
            </h2>
            <span className="font-academy italic text-base" style={{ color: 'var(--accent-brass)' }}>
              Kolaborasi &amp; Diskusi
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 nb-card p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="font-academy text-2xl font-bold">Mari Berdiskusi</h3>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Punya ide proyek pendidikan, kolaborasi desain antarmuka, atau masukan materi soal?
                  Kirimkan pesan langsung melalui formulir atau salin alamat email di bawah ini.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div
                  className="p-3.5 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-between gap-2"
                  style={{ backgroundColor: 'var(--glass-subtle)' }}
                >
                  <span className="text-xs font-mono-num truncate">rijalhisyam234@gmail.com</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email"
                    className="nb-btn px-2.5 py-1.5 text-xs font-bold flex items-center gap-1 shrink-0"
                    style={{
                      backgroundColor: 'var(--glass-elevated)',
                      color: 'var(--ink)',
                    }}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="mailto:rijalhisyam234@gmail.com"
                  className="nb-btn w-full px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: 'var(--accent-navy)',
                    color: 'var(--accent-navy-ink)',
                  }}
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Buka Aplikasi Email</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-7 nb-card-elevated p-6">
              {contactSent ? (
                <div
                  className="h-full flex flex-col justify-center items-start space-y-4 p-4 rounded-xl border-2 border-current"
                  style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}
                >
                  <h3 className="font-academy text-2xl font-bold">Pesan Siap Dikirim</h3>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Terima kasih, <strong>{senderName}</strong>. Pesan Anda telah dicatat di sesi
                    ini. Untuk respons tercepat, silakan gunakan juga tombol email langsung di
                    sebelah kiri.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSent(false);
                      setSenderName('');
                      setSenderEmail('');
                      setMessageText('');
                    }}
                    className="nb-btn px-4 py-2 text-xs font-bold"
                    style={{ backgroundColor: 'var(--glass-elevated)', color: 'var(--ink)' }}
                  >
                    Tulis Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="pf-name" className="block text-xs font-bold mb-1.5">
                        Nama Anda
                      </label>
                      <input
                        id="pf-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (contactError) setContactError('');
                        }}
                        placeholder="Nama lengkap"
                        className="nb-input w-full px-3.5 py-2.5 text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label htmlFor="pf-email" className="block text-xs font-bold mb-1.5">
                        Alamat Email
                      </label>
                      <input
                        id="pf-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (contactError) setContactError('');
                        }}
                        placeholder="nama@email.com"
                        className="nb-input w-full px-3.5 py-2.5 text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pf-message" className="block text-xs font-bold mb-1.5">
                      Pesan
                    </label>
                    <textarea
                      id="pf-message"
                      rows={4}
                      value={messageText}
                      onChange={(e) => {
                        setMessageText(e.target.value);
                        if (contactError) setContactError('');
                      }}
                      placeholder="Tuliskan pesan atau rencana kolaborasi..."
                      className="nb-input w-full px-3.5 py-2.5 text-sm font-medium resize-y"
                    />
                  </div>

                  {contactError && (
                    <p
                      role="alert"
                      className="text-xs font-bold px-3 py-2 rounded-xl border-2 border-current inline-block"
                      style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
                    >
                      {contactError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="nb-btn px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2"
                    style={{
                      backgroundColor: 'var(--accent-brass)',
                      color: 'var(--accent-brass-ink)',
                    }}
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Kirim Pesan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Project Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          style={{ backgroundColor: 'rgba(10, 9, 7, 0.72)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="nb-card-elevated w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div
              className="p-4 sm:p-5 border-b-2 flex items-center justify-between gap-4"
              style={{ borderColor: 'var(--border-ink)' }}
            >
              <div>
                <p className="text-xs font-mono-num" style={{ color: 'var(--accent-brass)' }}>
                  {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                </p>
                <h3 id="project-modal-title" className="font-academy text-xl sm:text-2xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="nb-btn p-2 shrink-0"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {selectedProject.imageUrl && (
                <div className="rounded-xl overflow-hidden border-2 border-[var(--border-ink)] bg-zinc-900">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.imageAlt || selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                </div>
              )}

              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {selectedProject.details}
              </p>

              <div className="pt-2 border-t border-current/20">
                <p className="text-xs font-mono-num font-bold">
                  Teknologi: {selectedProject.stack.join(' · ')}
                </p>
              </div>

              {selectedProject.isLiveQuiz && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onBackToQuiz();
                    }}
                    className="nb-btn px-5 py-2.5 text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--accent-crimson)',
                      color: 'var(--accent-crimson-ink)',
                    }}
                  >
                    Jalankan Aplikasi Kuis Sekarang
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
