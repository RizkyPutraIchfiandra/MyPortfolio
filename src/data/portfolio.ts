import type { ComponentType } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiVite,
  SiTailwindcss,
  SiShadcnui,
  SiFramer,
  SiSupabase,
  SiPostgresql,
  SiPrisma,
  SiExpo,
  SiPython,
  SiScikitlearn,
  SiFigma,
  SiGithub,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

export interface Skill {
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  label: string;
  color: string;
}

export const skills: Skill[] = [
  { Icon: SiReact, label: "React", color: "#61DAFB" },
  { Icon: SiNextdotjs, label: "Next.js", color: "#ffffff" },
  { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { Icon: SiVite, label: "Vite", color: "#646CFF" },
  { Icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4" },
  { Icon: SiShadcnui, label: "shadcn/ui", color: "#ffffff" },
  { Icon: SiFramer, label: "Framer Motion", color: "#0055FF" },
  { Icon: SiSupabase, label: "Supabase", color: "#3FCF8E" },
  { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169E1" },
  { Icon: SiPrisma, label: "Prisma", color: "#5A67D8" },
  { Icon: SiExpo, label: "Expo", color: "#ffffff" },
  { Icon: SiPython, label: "Python", color: "#3776AB" },
  { Icon: SiScikitlearn, label: "scikit-learn", color: "#F7931A" },
  { Icon: SiFigma, label: "Figma", color: "#F24E1E" },
  { Icon: SiGithub, label: "GitHub", color: "#ffffff" },
  { Icon: SiVercel, label: "Vercel", color: "#ffffff" },
  { Icon: SiNetlify, label: "Netlify", color: "#00C7B7" },
];

export interface Project {
  title: string;
  image: string;
  desc: string;
  link?: string;
  repo?: string;
  tags?: string[];
  course?: string;
  team?: boolean;
  imageFit?: "cover" | "contain";
  imageBg?: string;
}

export const figmaProjects: Project[] = [
  {
    title: "Kiddovate",
    image: "/projects/kiddovate.webp",
    desc: "Aplikasi monitoring gizi anak — cek nutrisi makanan, jadwal vaksinasi & imunisasi, chat & telpon dokter.",
    link: "https://www.figma.com/design/PLo1i68Tykas06BszTLkVJ/KIDDOVATE?node-id=0-1&p=f&t=hUbjfl5oLMOvbnoT-0",
    tags: ["Figma", "UI/UX", "Mobile App"],
    course: "Creativity & Innovation",
    team: true,
  },
  {
    title: "AbleJobs",
    image: "/projects/ablejobs.webp",
    desc: "Web platform pencarian lowongan kerja khusus penyandang disabilitas — dibangun dengan standar aksesibilitas internasional WCAG.",
    link: "https://www.figma.com/design/Tb7VR2FhQHqRECbV1m7SeL/AbleJobs?node-id=0-1&t=G5UetUDhV2hq04yK-1",
    tags: ["Figma", "UI/UX", "Web App", "WCAG"],
    course: "Human & Computer Interaction",
    team: true,
  },
  {
    title: "EduPulse Indonesia",
    image: "/projects/edupulse.webp",
    desc: "Platform komunitas mahasiswa untuk menemukan, memahami, dan berbagi informasi gaya mengajar dosen di seluruh Indonesia — supaya setiap mahasiswa bisa belajar dengan cara terbaik mereka.",
    link: "https://www.figma.com/design/HXOMnVs96mI6dvbALTjcYt/EduPulse?node-id=0-1&t=GprvhTVMFFcwhhaz-1",
    tags: ["Figma", "UI/UX", "Web App"],
    course: "Software Engineering",
    team: true,
  },
  {
    title: "Rubesa",
    image: "/projects/rubesa.webp",
    desc: "Ruang Belajar Bersama — platform yang mempermudah siswa SMA belajar lewat quiz interaktif, Virtual-Based Learning, dan kolaborasi antar pelajar untuk memajukan pendidikan Indonesia.",
    link: "https://www.figma.com/design/VvQe6wAzlo5rLVGWLbQgzk/RUBESA---Anita-Max-Wynn?node-id=19-2689&t=10QZJoqKRoLD7dtj-0",
    tags: ["Figma", "UI/UX", "Mobile App", "EdTech"],
    course: "TechFest 2025 · HIMTI Binus",
    team: false,
  },
  {
    title: "FontDale",
    image: "/projects/fontdale.webp",
    desc: "Modern premium destination untuk shopping, dining, culture, dan curated urban experiences — dirancang sebagai pengalaman digital yang elegan dan imersif.",
    link: "https://www.figma.com/design/it07g3x0e2HxgcZfPid1d2/Project-HCI-Lab?node-id=15-6&t=EZWLShpVWamYUbF4-1",
    tags: ["Figma", "UI/UX", "Web App"],
    course: "HCI Laboratorium",
    team: false,
  },
];

export const devProjects: Project[] = [
  {
    title: "AlurWorkflow — Alur",
    image: "/projects/alur.webp",
    imageFit: "contain",
    imageBg: "#eef3ff",
    desc: "Workspace otomasi & persetujuan alur kerja bisnis: pengajuan, tanda tangan berjenjang, dan pelacakan status dalam satu alur yang rapi.",
    link: "https://alur-workflow.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/AlurWorkflow",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    course: "SaaS · Workflow Automation",
    team: false,
  },
  {
    title: "StockFlow",
    image: "/projects/stockflow.webp",
    imageFit: "contain",
    imageBg: "#f4f1e8",
    desc: "Manajemen stok multi-gudang bersama Koli — transfer atomik antar gudang, stok opname, barcode/QR, dan pengadaan bertahap.",
    repo: "https://github.com/RizkyPutraIchfiandra/StockFlow",
    tags: ["React 19", "TypeScript", "Vite", "PostgreSQL", "Express", "Playwright"],
    course: "SaaS · Inventory System",
    team: false,
  },
  {
    title: "WebNikahV2 — Dimas & Intan",
    image: "/projects/webnikah-v2.webp",
    desc: "Undangan pernikahan digital dwibahasa bertema Botanical Luxury — link personal per tamu, hitung mundur ke hari H, peta lokasi, RSVP realtime via Supabase, dan pemutar musik. Dipakai sungguhan untuk 205 tamu.",
    link: "https://dimas-intan.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/WebNikahV2",
    tags: ["React 19", "TypeScript", "Supabase", "Framer Motion", "Leaflet"],
    course: "Client Project",
    team: false,
  },
  {
    title: "The Lost Signal",
    image: "/projects/lost-signal.webp",
    desc: "Game misteri first-person sinematik di browser — jelajahi fasilitas komunikasi terbengkalai, pulihkan peralatan, pecahkan sandi transmisi, dan rangkai bukti sebelum cerita runtuh.",
    link: "https://the-lost-signal.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/The-Lost-Signal",
    tags: ["Three.js", "TypeScript", "Vite", "WebGL2", "Vitest"],
    course: "Game · Three.js",
    team: false,
  },
  {
    title: "WaspadaLink",
    image: "/projects/waspada.webp",
    desc: "Penilai risiko link scam untuk konteks Indonesia — skor 0–100 yang selalu disertai alasan, tersedia sebagai web app dan ekstensi Chrome.",
    link: "https://waspadalink.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/WaspadaLink",
    tags: ["Python", "FastAPI", "Chrome Extension", "pytest"],
    course: "Cybersecurity · Web App",
    team: false,
  },
  {
    title: "WebNikahV1 — Dimas & Intan",
    image: "/projects/webnikah-v1.webp",
    desc: "Versi pertama undangan pernikahan digital Dimas & Intan bertema mocha hangat — link tamu personal, RSVP realtime, galeri, peta, dan pemutar musik.",
    link: "https://dimasintan.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/WebNikahV1",
    tags: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS 4", "Leaflet"],
    course: "Client Project",
    team: false,
  },
  {
    title: "SiPresMa UCN",
    image: "/projects/sispresma.webp",
    desc: "Sistem Presensi Mahasiswa berbasis pengenalan wajah untuk Universitas Cendekia Nusantara — multi-frame averaging + L2-normalization untuk akurasi tinggi tanpa menyimpan foto wajah (cuma vektor 128-dimensi). Dashboard admin dengan statistik real-time, manajemen mahasiswa, dan riwayat presensi.",
    link: "https://sipresma-ucn.vercel.app/",
    repo: "https://github.com/RizkyPutraIchfiandra/SiPresMa-UCN",
    tags: ["Next.js 14", "face-api.js", "PostgreSQL", "Prisma", "NextAuth"],
    course: "Full-stack · ML",
    team: false,
  },
  {
    title: "Personality Reranker",
    image: "/projects/personalityreranker.webp",
    desc: "Bilingual AI response-quality classifier yang menilai kandidat balasan AI berdasarkan emotional appropriateness & kesesuaian nada. Didukung 4 model terlatih (mBERT fine-tuned, Small Transformer, Bi-LSTM, TF-IDF) untuk evaluasi respons hangat vs dingin secara real-time.",
    link: "https://ai-personality-reranker.vercel.app/",
    repo: "https://github.com/syarofil42-gif/ai-personality-reranker",
    tags: ["mBERT", "Transformers", "NLP / AI", "React", "Bilingual ID/EN"],
    course: "AI · NLP",
    team: true,
  },
  {
    title: "Moodreader",
    image: "/projects/moodreader.webp",
    desc: "Sentiment analysis pendeteksi mood — tempel review atau pesan bahasa Inggris/Indonesia, model TF-IDF + logistic regression menilai positif/negatif lengkap dengan tingkat keyakinan. Berjalan penuh di browser, tanpa backend.",
    link: "https://moodreader.netlify.app/",
    repo: "https://github.com/RizkyPutraIchfiandra/Moodreader",
    tags: ["React", "scikit-learn", "TF-IDF", "Python", "No Backend"],
    course: "Web App · Personal Project",
    team: false,
  },
  {
    title: "Finku — Money Tracker",
    image: "/projects/finku.webp",
    desc: "Jajan tracker yang ngitungin uangmu tiap hari — set uang jajan bulanan & limit harian, catat pengeluaran, lihat sisa budget hari ini.",
    repo: "https://github.com/RizkyPutraIchfiandra/Finku-MoneyTracker",
    tags: ["Expo", "React Native", "Supabase", "NativeWind", "TypeScript"],
    course: "Mobile App · Personal Project",
    team: false,
  },
  {
    title: "AkuMalazzz — YouTuber Website",
    image: "/projects/malazzz.webp",
    desc: "Website personal untuk seorang YouTuber & streamer — live streaming, gameplay, highlight, komunitas Discord, dan real-time stats TikTok & YouTube yang update otomatis.",
    link: "https://aku-malazzz.vercel.app/",
    repo: "https://github.com/RizkyPutraIchfiandra/AkuMalazzz",
    tags: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS", "YouTube & TikTok API"],
    course: "Personal Project",
    team: false,
  },
  {
    title: "EduPulse Indonesia",
    image: "/projects/edupulse-dev.webp",
    desc: "Versi website dari EduPulse — platform komunitas mahasiswa untuk berbagi info gaya mengajar dosen di seluruh Indonesia.",
    link: "https://edupulse-indonesia.vercel.app/",
    repo: "https://github.com/RizkyPutraIchfiandra/EduPulse-Indonesia",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vercel"],
    course: "Software Engineering",
    team: true,
  },
  {
    title: "Biologi — DNA Toolkit",
    image: "/projects/dnatoolkit.webp",
    desc: "Lima alat DNA dalam satu halaman: visualizer HD, alignment Needleman-Wunsch, telusur struktur DNA, model 3D interaktif, dan pohon filogenetik UPGMA — jalan penuh di browser.",
    link: "https://dnatoolkit.vercel.app",
    repo: "https://github.com/RizkyPutraIchfiandra/Biologi-DNA-Toolkit",
    tags: ["JavaScript", "Three.js", "React", "Bioinformatics"],
    course: "Bioinformatics",
    team: false,
  },
  {
    title: "Needleman-Wunsch Algorithm",
    image: "/projects/needleman-wunsch.webp",
    desc: "Web app untuk menghitung DNA Sequence Alignment menggunakan algoritma Needleman-Wunsch — scoring matrix, traceback, dan hasil alignment optimal antar dua sekuens.",
    link: "https://needleman-neobrutalism.vercel.app/",
    repo: "https://github.com/RizkyPutraIchfiandra/Needleman-Wunsch-Algorithm",
    tags: ["HTML", "CSS", "JavaScript", "Algorithm", "Bioinformatics"],
    course: "Bioinformatics",
    team: false,
  },
  {
    title: "Spam Email Detector",
    image: "/projects/spam-detector.webp",
    desc: "Klasifikasi email spam/ham dengan TF-IDF + Multinomial Naive Bayes, disajikan lewat Flask dengan evaluasi model yang mudah dibaca.",
    repo: "https://github.com/RizkyPutraIchfiandra/MachineLearning-SpamEmailDetector",
    tags: ["Python", "scikit-learn", "Flask", "TF-IDF", "Naive Bayes"],
    course: "AI · NLP",
    team: false,
  },
  {
    title: "BiWeather",
    image: "/projects/biweather.webp",
    desc: "Aplikasi front-end prediksi cuaca berbasis AI untuk tugas mata kuliah — prakiraan, tren suhu, dan insight cuaca yang mudah dibaca.",
    repo: "https://github.com/RizkyPutraIchfiandra/Front-End-Project-AI-BiWeather",
    tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS"],
    course: "AI · Frontend",
    team: false,
  },
];

export const totalProjects = figmaProjects.length + devProjects.length;

export const stats = [
  { value: "2", label: "Years coding" },
  { value: String(totalProjects), label: "Projects built" },
  { value: "2", label: "Clients" },
  { value: "2", label: "SaaS in progress" },
];

export const education = [
  {
    yearStart: "2022",
    yearEnd: "NOW",
    period: "2022 — Present",
    level: "S1 · Bachelor's Degree",
    institution: "Computer Science",
    focus: "Software Engineering",
    desc: "Computer Science, Software Engineering track. Where most of what I know about systems and architecture actually got tested.",
    isCurrent: true,
  },
  {
    yearStart: "2019",
    yearEnd: "2022",
    period: "2019 — 2022",
    level: "SMA · Senior High School",
    institution: "SMAN 1 Cibinong",
    focus: "MIPA (Mathematics & Natural Sciences)",
    desc: "MIPA major. Math and physics, three years of it. Turned out to be good practice for debugging.",
    isCurrent: false,
  },
  {
    yearStart: "2016",
    yearEnd: "2019",
    period: "2016 — 2019",
    level: "SMP · Junior High School",
    institution: "SMP SMART Cibinong",
    focus: "General Studies",
    desc: "First time I opened a code editor. Nothing I made then still runs, but it started here.",
    isCurrent: false,
  },
];
