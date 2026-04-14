'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Gamepad2, Zap, Shield, Clock, MapPin, Phone, Star, ArrowRight,
  ChevronRight, Sparkles, Trophy, Users, Headphones, CheckCircle2,
  Play, Menu, X
} from 'lucide-react';

/* ── Animated counter hook ── */
function useCountUp(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const frame = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [target, duration, active]);
  return count;
}

function StatItem({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const n = useCountUp(value, 1800, active);
  return (
    <div className="text-center">
      <p className="text-2xl sm:text-3xl font-black text-white leading-none">
        <span className="text-gradient-primary">{n}{suffix}</span>
      </p>
      <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-widest mt-1.5">{label}</p>
    </div>
  );
}

const GAMES = [
  'Spider-Man 2','God of War','Horizon FW','Gran Turismo 7','Final Fantasy XVI',
  'Resident Evil 4','Baldur\'s Gate 3','Elden Ring','Hogwarts Legacy',
  'Cyberpunk 2077','Ghost of Tsushima','Demon\'s Souls','Returnal','Star Wars Jedi',
];

const NAV_LINKS = [
  { label: 'Konsol', href: '#konsol' },
  { label: 'Paket', href: '#paket' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Testimoni', href: '#testimoni' },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  /* Scroll & stats observer */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('animate-fade-in');
          if (e.target === statsRef.current) setStatsVisible(true);
        }
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('[data-observe]').forEach((el) => io.observe(el));
    if (statsRef.current) io.observe(statsRef.current);
    return () => io.disconnect();
  }, []);

  /* Close menu on nav click */
  const handleNavClick = () => setMenuOpen(false);

  /* Data */
  const consoles = [
    {
      name: 'PlayStation 5', subtitle: 'Next-Gen Performance',
      specs: ['4K Gaming @ 120fps', 'Ray Tracing Canggih', 'SSD Ultra-Cepat', 'DualSense Haptic'],
      price: 150, badge: 'Terbaru',
      gradient: 'from-violet-600 via-purple-700 to-indigo-800',
      accent: '#6c63ff', glowStyle: { '--glow': '#6c63ff' } as React.CSSProperties,
    },
    {
      name: 'PS5 Slim', subtitle: 'Compact Premium Edition',
      specs: ['Performa PS5 Penuh', 'Desain Ramping', 'Hemat Ruang', 'Efisiensi Tinggi'],
      price: 140, badge: 'Populer',
      gradient: 'from-pink-600 via-rose-600 to-red-700',
      accent: '#ff3d8a', glowStyle: { '--glow': '#ff3d8a' } as React.CSSProperties,
    },
    {
      name: 'PlayStation 4', subtitle: 'Classic Gaming Power',
      specs: ['Gaming 1080p-1440p', 'Ribuan Judul Game', 'Harga Terjangkau', 'Proven Reliability'],
      price: 80, badge: 'Value Pick',
      gradient: 'from-cyan-600 via-teal-600 to-blue-700',
      accent: '#00e5ff', glowStyle: { '--glow': '#00e5ff' } as React.CSSProperties,
    },
  ];

  const packages = [
    {
      name: 'Casual Play', duration: '4 Jam', price: 'IDR 150K', popular: false, Icon: Play,
      features: ['1 Konsol Pilihan', '2 Controller', 'Pilih Game Sendiri', 'Basic Support'],
    },
    {
      name: 'Gaming Session', duration: '24 Jam', price: 'IDR 350K', popular: true, Icon: Trophy,
      features: ['1 Konsol Premium', 'Game Tak Terbatas', 'Snack Gratis', 'Support 24/7', 'Pengiriman Gratis'],
    },
    {
      name: 'Full Experience', duration: 'Fleksibel', price: 'IDR 699K', popular: false, Icon: Sparkles,
      features: ['Multi Konsol', 'Semua Game', 'Setup Gratis', 'Priority Support', 'Bebas Maintenance'],
    },
  ];

  const features = [
    { Icon: Zap, title: 'Teknologi Terkini', color: '#6c63ff',
      desc: 'Konsol generasi terbaru dengan performa gaming 4K dan visual menakjubkan. Selalu terupdate dengan unit terbaru.' },
    { Icon: Shield, title: 'Terlindungi Penuh', color: '#ff3d8a',
      desc: 'Asuransi lengkap dan sistem keamanan premium untuk ketenangan pikiran. Kami jaga setiap perangkat dengan ketat.' },
    { Icon: Clock, title: 'Sewa Fleksibel', color: '#00e5ff',
      desc: 'Booking online mudah dengan pengiriman cepat atau ambil di toko. Pilih durasi tanpa biaya tersembunyi.' },
  ];

  const testimonials = [
    { name: 'Rizky Pratama', role: 'Hardcore Gamer', avatar: 'RP', color: '#6c63ff', rating: 5,
      text: 'Pelayanan luar biasa! PS5-nya dalam kondisi sempurna dan game library-nya sangat lengkap. Sudah langganan 6 bulan!' },
    { name: 'Sinta Dewi', role: 'Casual Player', avatar: 'SD', color: '#ff3d8a', rating: 5,
      text: 'Pertama kali nyoba sewa dan langsung ketagihan. Harganya terjangkau dan konsol datang bersih + terawat. Recommended!' },
    { name: 'Andi Firmansyah', role: 'Content Creator', avatar: 'AF', color: '#00e5ff', rating: 5,
      text: 'Pilihan game-nya gila! Spider-Man 2, God of War, semuanya ada. Support-nya juga fast response 24 jam nonstop.' },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ═══════════════════════════════
          NAVBAR
      ═══════════════════════════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-[rgba(5,5,8,0.92)] backdrop-blur-2xl border-b border-[rgba(108,99,255,0.15)] shadow-xl shadow-black/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 flex-shrink-0" style={{ minHeight: 'auto', minWidth: 'auto' }}>
            <div className="relative w-9 h-9 flex-shrink-0">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-70 blur-sm" />
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="text-base font-bold text-white tracking-tight">
              Play<span className="text-gradient-primary">Hub</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-smooth"
                style={{ minHeight: 'auto', minWidth: 'auto' }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex btn-primary px-5 h-10 text-sm gap-1.5">
              Pesan Sekarang <ChevronRight className="w-3.5 h-3.5" />
            </button>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-smooth flex-shrink-0"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-[rgba(5,5,8,0.97)] border-t border-[rgba(108,99,255,0.12)] px-4 py-4 space-y-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={handleNavClick}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-smooth"
                style={{ minHeight: 'auto' }}
              >
                {l.label} <ChevronRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
            <div className="pt-2">
              <button className="btn-primary w-full h-12 text-sm justify-center">
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════
          HERO
      ═══════════════════════════════ */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 bg-grid pointer-events-none" />

        {/* Gradient orbs — contained, no overflow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-20 animate-pulse-glow"
            style={{ background: 'radial-gradient(circle, #6c63ff, transparent 70%)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-72 h-48 sm:h-72 rounded-full opacity-15 animate-pulse-glow"
            style={{ background: 'radial-gradient(circle, #ff3d8a, transparent 70%)', animationDelay: '1.5s' }} />
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--background))' }} />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* ── Left: text ── */}
            <div className="space-y-7 order-2 lg:order-1">
              <div className="animate-fade-in" style={{ animationDelay: '0.05s' }}>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                  <Sparkles className="w-3 h-3" /> Next-Generation Gaming Platform
                </span>
              </div>

              <div className="space-y-1 animate-fade-in" style={{ animationDelay: '0.15s' }}>
                <h1 className="font-black text-white leading-none" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', letterSpacing: '-0.03em' }}>
                  Sewa
                </h1>
                <h1 className="font-black leading-none text-shimmer" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', letterSpacing: '-0.03em' }}>
                  PS Gaming
                </h1>
                <h1 className="font-black text-white leading-none" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', letterSpacing: '-0.03em' }}>
                  Premium.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md animate-fade-in" style={{ animationDelay: '0.3s' }}>
                Rasakan pengalaman bermain game premium dengan konsol generasi terbaru. Ribuan judul game menanti dengan sistem sewa fleksibel dan terjangkau.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <button className="btn-primary px-7 h-12 text-sm gap-2.5 justify-center">
                  Mulai Sekarang <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-ghost px-7 h-12 text-sm justify-center">
                  Lihat Katalog
                </button>
              </div>

              {/* Stats */}
              <div ref={statsRef} className="grid grid-cols-3 gap-4 pt-6 border-t border-[rgba(108,99,255,0.15)] animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <StatItem value={500} suffix="+" label="Game Library" active={statsVisible} />
                <StatItem value={10} suffix="K+" label="Happy Users" active={statsVisible} />
                <StatItem value={24} suffix="/7" label="Support" active={statsVisible} />
              </div>
            </div>

            {/* ── Right: visual card ── */}
            <div className="flex items-center justify-center order-1 lg:order-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {/* Rings — only on lg+ to prevent overflow */}
              <div className="relative flex items-center justify-center w-full max-w-sm mx-auto">
                {/* Rings hidden on small screens */}
                <div className="hidden sm:block absolute w-[340px] h-[340px] rounded-full border border-[rgba(108,99,255,0.12)] animate-spin-slow pointer-events-none" />
                <div className="hidden sm:block absolute w-[280px] h-[280px] rounded-full border border-[rgba(255,61,138,0.08)] animate-spin-slow-reverse pointer-events-none" />

                {/* Glow blob */}
                <div className="absolute w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }} />

                {/* Center card */}
                <div className="relative z-10 animate-float-slow">
                  <div className="absolute inset-0 rounded-3xl blur-2xl opacity-50"
                    style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }} />
                  <div className="relative glass-card rounded-3xl border border-[rgba(108,99,255,0.25)] p-7 sm:p-8 w-56 sm:w-64">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                        <Gamepad2 className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-white text-base">PlayStation 5</p>
                        <p className="text-xs text-muted-foreground">Available Now</p>
                      </div>
                      <div className="flex items-center justify-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-[10px] text-muted-foreground ml-1">5.0</span>
                      </div>
                      <div className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                        style={{ background: 'rgba(108,99,255,0.18)', border: '1px solid rgba(108,99,255,0.3)' }}>
                        IDR 150K/hari
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges — positioned relative to this container, not viewport */}
                <div className="absolute top-2 right-0 sm:-right-4 z-20 glass-card px-3 py-1.5 rounded-xl border border-[rgba(0,229,255,0.2)]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[11px] font-medium text-white whitespace-nowrap">Online Now</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-0 sm:-left-4 z-20 glass-card px-3 py-1.5 rounded-xl border border-[rgba(255,61,138,0.2)]">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-3 h-3 text-amber-400" />
                    <span className="text-[11px] font-medium text-white whitespace-nowrap">#1 Gaming Rental</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          GAME MARQUEE
      ═══════════════════════════════ */}
      <div className="border-y border-[rgba(108,99,255,0.1)] bg-[rgba(108,99,255,0.03)] overflow-hidden py-4">
        <div className="flex">
          <div className="flex gap-4 animate-marquee-left flex-shrink-0 min-w-full">
            {[...GAMES, ...GAMES].map((g, i) => (
              <span key={i} className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(108,99,255,0.13)] bg-[rgba(108,99,255,0.05)] flex-shrink-0 text-xs font-medium text-muted-foreground whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: i % 3 === 0 ? '#6c63ff' : i % 3 === 1 ? '#ff3d8a' : '#00e5ff' }} />
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════
          CONSOLES
      ═══════════════════════════════ */}
      <section id="konsol" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[rgba(108,99,255,0.4)] to-transparent" />

        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
            <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
              Pilihan Konsol
            </span>
            <h2 className="font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Gaming Tanpa <span className="text-gradient-primary">Batas</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Koleksi konsol terbaru dengan kondisi prima dan spesifikasi terdepan
            </p>
          </div>

          {/* Tab selector — horizontally scrollable on mobile */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide justify-start sm:justify-center">
            {consoles.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-smooth flex-shrink-0"
                style={activeTab === i
                  ? { background: `${c.accent}20`, border: `1px solid ${c.accent}40`, color: c.accent }
                  : { background: 'rgba(255,255,255,0.03)', border: '1px solid transparent', color: 'var(--muted-foreground)' }
                }
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Console cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {consoles.map((c, i) => (
              <div
                key={i}
                className={`glass-card rounded-2xl overflow-hidden flex flex-col border border-[rgba(255,255,255,0.06)] transition-smooth ${activeTab === i ? 'lg:scale-105 border-[rgba(108,99,255,0.25)]' : ''}`}
                data-observe
              >
                {/* Gradient header */}
                <div className={`relative h-44 sm:h-48 bg-gradient-to-br ${c.gradient} overflow-hidden flex-shrink-0`}>
                  {/* Subtle noise */}
                  <div className="absolute inset-0 opacity-20 mix-blend-overlay"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
                  {/* Badge */}
                  <span className="absolute top-3.5 right-3.5 text-[11px] font-bold text-white bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                    {c.badge}
                  </span>
                  {/* Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Gamepad2 className="w-20 h-20 text-white/30" />
                  </div>
                  {/* Price */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
                    <span className="text-2xl font-black text-white">IDR {c.price}K</span>
                    <span className="text-white/60 text-sm ml-1">/hari</span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-grow p-5 space-y-4">
                  <div>
                    <h3 className="font-bold text-lg text-white">{c.name}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{c.subtitle}</p>
                  </div>
                  <ul className="space-y-2 flex-grow">
                    {c.specs.map((s, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: c.accent }} />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="w-full h-11 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-smooth mt-1"
                    style={{ background: `${c.accent}18`, border: `1px solid ${c.accent}35` }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = `${c.accent}35`; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = `${c.accent}18`; }}
                  >
                    Sewa Sekarang <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          PACKAGES
      ═══════════════════════════════ */}
      <section id="paket" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[rgba(255,61,138,0.4)] to-transparent" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
            <span className="text-[11px] font-bold tracking-widest uppercase text-secondary bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 inline-block">
              Paket Harga
            </span>
            <h2 className="font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Harga untuk <span className="text-gradient-pink">Semua</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Pilih paket yang sesuai kebutuhan dan preferensi gaming Anda
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {packages.map((pkg, i) => {
              const { Icon } = pkg;
              return (
                <div key={i} className={`relative ${pkg.popular ? 'lg:-mt-3 lg:mb-3' : ''}`} data-observe>
                  {pkg.popular ? (
                    /* Popular: gradient border wrapper */
                    <div className="gradient-border h-full">
                      <div className="relative h-full rounded-2xl flex flex-col p-7 space-y-6" style={{ background: 'var(--card)' }}>
                        {/* Popular badge */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold text-white"
                            style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                            <Star className="w-3 h-3 fill-white" /> Pilihan Terbaik
                          </span>
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
                            <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-4xl font-black text-white tracking-tight">{pkg.price}</p>
                          <p className="text-xs text-muted-foreground mt-1">Per sesi penggunaan</p>
                        </div>

                        <ul className="space-y-3 flex-grow">
                          {pkg.features.map((f, j) => (
                            <li key={j} className="flex items-center gap-3 text-sm text-[rgba(240,240,255,0.85)]">
                              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>

                        <button className="btn-primary w-full h-12 text-sm justify-center">
                          Pesan Sekarang
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Regular package */
                    <div className="glass-card h-full rounded-2xl flex flex-col p-7 space-y-6 border border-[rgba(255,255,255,0.06)]">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)]">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
                          <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-4xl font-black text-white tracking-tight">{pkg.price}</p>
                        <p className="text-xs text-muted-foreground mt-1">Per sesi penggunaan</p>
                      </div>

                      <ul className="space-y-3 flex-grow">
                        {pkg.features.map((f, j) => (
                          <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                            {f}
                          </li>
                        ))}
                      </ul>

                      <button className="btn-ghost w-full h-12 text-sm justify-center">
                        Pilih Paket
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FEATURES
      ═══════════════════════════════ */}
      <section id="keunggulan" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[rgba(0,229,255,0.4)] to-transparent" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
            <span className="text-[11px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-4 py-2 rounded-full border border-accent/20 inline-block">
              Mengapa PlayHub?
            </span>
            <h2 className="font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Keunggulan <span className="text-gradient-blue">Premium</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Layanan gaming rental terbaik dengan standar kualitas internasional
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ Icon, title, color, desc }, i) => (
              <div key={i} className="glass-card group rounded-2xl p-7 space-y-5 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(108,99,255,0.25)] transition-smooth cursor-default" data-observe>
                <div className="w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-white">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium" style={{ color }}>
                  Pelajari lebih lanjut <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════ */}
      <section id="testimoni" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[rgba(108,99,255,0.4)] to-transparent" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
            <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
              Testimoni
            </span>
            <h2 className="font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
              Yang Mereka <span className="text-gradient-primary">Katakan</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Lebih dari 10.000 gamer puas yang telah merasakan pengalaman gaming premium bersama PlayHub
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 space-y-4 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(108,99,255,0.2)] transition-smooth" data-observe>
                <div className="flex items-center gap-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-[rgba(240,240,255,0.8)] leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-[rgba(255,255,255,0.05)]">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}70)` }}>
                    {t.avatar}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="font-semibold text-sm text-white truncate">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-12 pt-12 border-t border-[rgba(108,99,255,0.1)]">
            {[
              { Icon: Users, value: '10K+', label: 'Pengguna Aktif' },
              { Icon: Trophy, value: '500+', label: 'Judul Game' },
              { Icon: Star, value: '4.9/5', label: 'Rating Rata-rata' },
              { Icon: Headphones, value: '24/7', label: 'Customer Support' },
            ].map(({ Icon, value, label }, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.15)]">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <p className="font-black text-xl text-white">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          CTA
      ═══════════════════════════════ */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-[rgba(108,99,255,0.4)] to-transparent" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(108,99,255,0.07), rgba(255,61,138,0.04), transparent)' }} />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="gradient-border rounded-3xl" style={{ padding: '2px' }}>
            <div className="rounded-3xl px-6 py-10 sm:px-12 sm:py-14 space-y-8" style={{ background: 'rgba(10,10,18,0.9)', backdropFilter: 'blur(20px)' }}>
              <div className="space-y-4" data-observe>
                <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
                  Mulai Sekarang
                </span>
                <h2 className="font-black text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
                  Siap <span className="text-shimmer">Level Up</span>?
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Dapatkan <strong className="text-white">diskon 20%</strong> untuk booking pertama Anda. Tim support siap membantu 24/7.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="btn-primary px-8 h-13 h-12 text-sm gap-2.5 justify-center">
                  Pesan Sekarang <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-ghost px-8 h-12 text-sm gap-2 justify-center">
                  Chat WhatsApp <Phone className="w-4 h-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                {[
                  { Icon: MapPin, title: 'Lokasi Kami', detail: 'Jl. Gaming No. 123, Jakarta Selatan' },
                  { Icon: Phone, title: 'Hubungi Kami', detail: '+62 812 3456 7890' },
                ].map(({ Icon, title, detail }, i) => (
                  <div key={i} className="flex items-center gap-3 text-left">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)]">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">{title}</p>
                      <p className="text-xs text-muted-foreground">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FOOTER
      ═══════════════════════════════ */}
      <footer className="border-t border-[rgba(108,99,255,0.1)] px-4 sm:px-6 lg:px-12 pt-14 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Top grid: 1 col on mobile → 2 col on sm → 4 col on lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <a href="#" className="flex items-center gap-2.5" style={{ minHeight: 'auto', minWidth: 'auto' }}>
                <div className="relative w-9 h-9 flex-shrink-0">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-60 blur-sm" />
                  <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-white" />
                  </div>
                </div>
                <span className="font-bold text-white">Play<span className="text-gradient-primary">Hub</span></span>
              </a>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Platform rental gaming terpercaya dengan standar kualitas premium dan pengalaman gaming terbaik di Indonesia.
              </p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs text-muted-foreground ml-2">4.9/5 dari 2.000+ review</span>
              </div>
            </div>

            {/* Link columns — 2 per row on mobile sm */}
            {[
              { title: 'Produk', links: ['PlayStation 5', 'PS5 Slim', 'PlayStation 4', 'Bundle Paket'] },
              { title: 'Perusahaan', links: ['Tentang Kami', 'Blog', 'Karir', 'Press'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Contact', 'FAQ'] },
            ].map((col) => (
              <div key={col.title} className="space-y-4">
                <p className="font-semibold text-sm text-white">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-white transition-smooth inline-flex items-center gap-1 group"
                        style={{ minHeight: 'auto', minWidth: 'auto' }}
                      >
                        {link}
                        <ChevronRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-smooth" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[rgba(255,255,255,0.05)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              © 2024 PlayHub. Semua hak cipta dilindungi. Bermain dengan aman dan bertanggung jawab.
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Semua sistem berjalan normal
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
