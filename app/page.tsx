'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Gamepad2, Zap, Shield, Clock, MapPin, Phone, Star, ArrowRight,
  ChevronRight, Sparkles, Trophy, Users, Headphones, CheckCircle2,
  Play, Menu, X, Truck, CalendarCheck, Smile, TrendingUp, Bell,
} from 'lucide-react';

/* ══════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════ */
function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let rx = 0, ry = 0, mx = 0, my = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    const tick = () => {
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top  = `${my}px`;
      }
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top  = `${ry}px`;
      }
      requestAnimationFrame(tick);
    };
    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);
    const els = document.querySelectorAll('button, a, [data-hover]');
    els.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave); });
    window.addEventListener('mousemove', onMove);
    const raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      els.forEach(el => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave); });
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className={`cursor-dot  ${hovering ? 'hovering' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  );
}

/* ══════════════════════════════════════════════
   SOCIAL PROOF TOAST
══════════════════════════════════════════════ */
const PROOFS = [
  { name: 'Budi S.', city: 'Bandung', item: 'PS5', time: '2 mnt lalu' },
  { name: 'Rina K.', city: 'Surabaya', item: 'PS5 Slim', time: '5 mnt lalu' },
  { name: 'Dika A.', city: 'Yogyakarta', item: 'PS5', time: '8 mnt lalu' },
  { name: 'Sari M.', city: 'Medan', item: 'PlayStation 4', time: '11 mnt lalu' },
  { name: 'Arif R.', city: 'Makassar', item: 'PS5', time: '14 mnt lalu' },
];

function SocialProofToast() {
  const [toast, setToast] = useState<(typeof PROOFS)[0] | null>(null);
  const [visible, setVisible] = useState(false);
  const idxRef = useRef(0);

  useEffect(() => {
    const show = () => {
      const item = PROOFS[idxRef.current % PROOFS.length];
      idxRef.current++;
      setToast(item);
      setVisible(true);
      setTimeout(() => setVisible(false), 3800);
    };
    const t1 = setTimeout(show, 3000);
    const interval = setInterval(show, 9000);
    return () => { clearTimeout(t1); clearInterval(interval); };
  }, []);

  if (!toast) return null;
  return (
    <div className="toast-wrap">
      <div className={`glass-card px-4 py-3 rounded-2xl border border-[rgba(124,111,255,0.2)] max-w-[260px] transition-all duration-400 ${visible ? 'animate-toast-in opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #7c6fff, #ff3d8a)' }}>
            <Gamepad2 className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">{toast.name} dari {toast.city}</p>
            <p className="text-[11px] text-muted-foreground">baru memesan <span className="text-primary font-medium">{toast.item}</span></p>
            <p className="text-[10px] text-muted-foreground/70">{toast.time}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   ANIMATED COUNT UP
══════════════════════════════════════════════ */
function useCountUp(target: number, duration = 1800, active = false) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const frame = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [target, duration, active]);
  return n;
}

function StatItem({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const n = useCountUp(value, 1800, active);
  return (
    <div className="text-center">
      <p className="font-black text-white leading-none" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)' }}>
        <span className="text-gradient-primary">{n}{suffix}</span>
      </p>
      <p className="text-[10px] sm:text-xs text-muted-foreground font-semibold uppercase tracking-widest mt-1.5">{label}</p>
    </div>
  );
}

/* ══════════════════════════════════════════════
   3D TILT CARD
══════════════════════════════════════════════ */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    ref.current.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale3d(1.02,1.02,1.02)`;
  }, []);
  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
  }, []);
  return (
    <div ref={ref} className={`tilt-card ${className ?? ''}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════
   GAMES MARQUEE DATA
══════════════════════════════════════════════ */
const GAMES = [
  'Spider-Man 2','God of War Ragnarök','Horizon Forbidden West','Gran Turismo 7',
  'Final Fantasy XVI','Resident Evil 4 Remake','Baldur\'s Gate 3','Elden Ring',
  'Hogwarts Legacy','Cyberpunk 2077','Ghost of Tsushima','Demon\'s Souls',
  'Returnal','Star Wars Jedi Survivor','Ratchet & Clank','Astro\'s Playroom',
];

const NAV = [
  { label: 'Konsol', href: '#konsol' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Paket', href: '#paket' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Testimoni', href: '#testimoni' },
];

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function Home() {
  const [scrolled,      setScrolled]      = useState(false);
  const [menuOpen,      setMenuOpen]      = useState(false);
  const [statsVisible,  setStatsVisible]  = useState(false);
  const [activeTab,     setActiveTab]     = useState(0);
  const [billing,       setBilling]       = useState<'hari' | 'minggu'>('hari');
  const [stickyVisible, setStickyVisible] = useState(false);

  const statsRef  = useRef<HTMLDivElement>(null);
  const heroRef   = useRef<HTMLDivElement>(null);
  const mouseRef  = useRef({ x: 0, y: 0 });
  const parallaxA = useRef<HTMLDivElement>(null);
  const parallaxB = useRef<HTMLDivElement>(null);

  /* Scroll handler */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setStickyVisible(y > 400);
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  /* Intersection observer */
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-fade-in');
        if (e.target === statsRef.current) setStatsVisible(true);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('[data-observe]').forEach(el => io.observe(el));
    if (statsRef.current) io.observe(statsRef.current);
    return () => io.disconnect();
  }, []);

  /* Mouse parallax (hero) */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
      if (parallaxA.current) {
        parallaxA.current.style.transform = `translate(${mouseRef.current.x * -30}px, ${mouseRef.current.y * -20}px)`;
      }
      if (parallaxB.current) {
        parallaxB.current.style.transform = `translate(${mouseRef.current.x * 20}px, ${mouseRef.current.y * 15}px)`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  /* ── Data ── */
  const consoles = [
    {
      name: 'PlayStation 5', subtitle: 'Next-Gen Performance',
      specs: ['4K Gaming @ 120fps', 'Ray Tracing Canggih', 'SSD Ultra-Cepat', 'DualSense Haptic'],
      priceDay: 150, priceWeek: 850,
      badge: 'Terbaru', viewers: 12,
      gradient: 'from-violet-700 via-purple-700 to-indigo-800',
      accent: '#7c6fff',
    },
    {
      name: 'PS5 Slim', subtitle: 'Compact Premium Edition',
      specs: ['Performa PS5 Penuh', 'Desain Ramping', 'Hemat Ruang', 'Efisiensi Tinggi'],
      priceDay: 140, priceWeek: 790,
      badge: 'Populer', viewers: 8,
      gradient: 'from-pink-700 via-rose-600 to-red-700',
      accent: '#ff3d8a',
    },
    {
      name: 'PlayStation 4', subtitle: 'Classic Gaming Power',
      specs: ['Gaming 1080p-1440p', 'Ribuan Judul Game', 'Harga Terjangkau', 'Proven Reliability'],
      priceDay: 80, priceWeek: 450,
      badge: 'Value Pick', viewers: 5,
      gradient: 'from-cyan-700 via-teal-600 to-blue-700',
      accent: '#00e5ff',
    },
  ];

  const steps = [
    { n: '01', Icon: CalendarCheck, title: 'Pilih & Pesan', desc: 'Pilih konsol dan paket yang sesuai, lakukan pemesanan online dalam 2 menit.' },
    { n: '02', Icon: Truck,         title: 'Kami Antar',    desc: 'Konsol dikemas profesional dan diantar ke lokasi Anda dengan cepat dan aman.' },
    { n: '03', Icon: Smile,         title: 'Main & Nikmati', desc: 'Nyalakan, mainkan ribuan game, dan rasakan pengalaman gaming premium.' },
  ];

  const packages = [
    {
      name: 'Casual Play', duration: '4 Jam', Icon: Play, popular: false,
      priceDay: 150, priceWeek: null,
      features: ['1 Konsol Pilihan', '2 Controller', 'Pilih Game Sendiri', 'Basic Support'],
    },
    {
      name: 'Gaming Session', duration: '24 Jam / 1 Minggu', Icon: Trophy, popular: true,
      priceDay: 350, priceWeek: 1990,
      features: ['1 Konsol Premium', 'Game Tak Terbatas', 'Snack Gratis', 'Support 24/7', 'Pengiriman Gratis'],
    },
    {
      name: 'Full Experience', duration: 'Fleksibel', Icon: Sparkles, popular: false,
      priceDay: 699, priceWeek: 3990,
      features: ['Multi Konsol', 'Semua Game', 'Setup Gratis', 'Priority Support', 'Bebas Maintenance'],
    },
  ];

  const features = [
    { Icon: Zap,    title: 'Teknologi Terkini', color: '#7c6fff',
      desc: 'Konsol generasi terbaru dengan performa 4K dan visual yang memukau. Selalu terupdate.' },
    { Icon: Shield, title: 'Terlindungi Penuh', color: '#ff3d8a',
      desc: 'Asuransi lengkap dan keamanan premium. Kami jaga setiap perangkat dengan standar ketat.' },
    { Icon: Clock,  title: 'Sewa Fleksibel',   color: '#00e5ff',
      desc: 'Booking mudah, pengiriman cepat. Pilih durasi tanpa biaya tersembunyi.' },
  ];

  const testimonials = [
    { name: 'Rizky Pratama', role: 'Hardcore Gamer', avatar: 'RP', color: '#7c6fff', rating: 5,
      text: 'Pelayanan luar biasa! PS5-nya kondisi sempurna, game library lengkap. Sudah langganan 6 bulan dan tidak pernah kecewa.' },
    { name: 'Sinta Dewi', role: 'Casual Player', avatar: 'SD', color: '#ff3d8a', rating: 5,
      text: 'Pertama kali nyoba sewa langsung ketagihan. Harga terjangkau, konsol datang bersih dan terawat. Super recommended!' },
    { name: 'Andi Firmansyah', role: 'Content Creator', avatar: 'AF', color: '#00e5ff', rating: 5,
      text: 'Pilihan game-nya gila! Spider-Man 2, God of War, semua ada. Support fast response 24 jam. Terbaik se-Indonesia!' },
  ];

  const price = (val: number | null) => val === null ? '-' : `IDR ${val}K`;

  return (
    <>
      <CustomCursor />
      <SocialProofToast />

      <main className="min-h-screen bg-background text-foreground">

        {/* ═════════════════════════
            NAVBAR
        ═════════════════════════ */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[rgba(4,4,10,0.92)] backdrop-blur-2xl border-b border-[rgba(124,111,255,0.14)] shadow-2xl shadow-black/50' : 'bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 flex-shrink-0" data-hover style={{ minHeight: 'auto', minWidth: 'auto' }}>
              <div className="relative w-9 h-9 flex-shrink-0">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-70 blur-sm" />
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4 text-white" />
                </div>
              </div>
              <span className="font-black text-white tracking-tight">Play<span className="text-gradient-primary">Hub</span></span>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {NAV.map(l => (
                <a key={l.label} href={l.href} data-hover className="px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-smooth" style={{ minHeight: 'auto', minWidth: 'auto' }}>
                  {l.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden lg:flex btn-primary px-5 h-10 text-sm gap-1.5">
                Pesan Sekarang <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)} data-hover className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-smooth flex-shrink-0" aria-label="Menu">
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <div className={`lg:hidden overflow-hidden transition-all duration-350 ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="bg-[rgba(4,4,10,0.97)] border-t border-[rgba(124,111,255,0.1)] px-4 py-3 space-y-1">
              {NAV.map(l => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} data-hover className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-smooth" style={{ minHeight: 'auto' }}>
                  {l.label} <ChevronRight className="w-4 h-4 opacity-40" />
                </a>
              ))}
              <div className="pt-2">
                <button className="btn-primary w-full h-12 text-sm justify-center">Pesan Sekarang</button>
              </div>
            </div>
          </div>
        </nav>

        {/* ═════════════════════════
            HERO
        ═════════════════════════ */}
        <section ref={heroRef} className="relative min-h-screen flex items-center pt-16 overflow-hidden">
          {/* Animated mesh / grid */}
          <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

          {/* Parallax orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div ref={parallaxA} className="absolute top-1/4 left-1/5 w-72 sm:w-[500px] h-72 sm:h-[500px] rounded-full opacity-18 animate-pulse-glow animate-mesh"
              style={{ background: 'radial-gradient(circle, #7c6fff, transparent 68%)', transition: 'transform 0.1s ease-out' }} />
            <div ref={parallaxB} className="absolute bottom-1/4 right-1/5 w-56 sm:w-[380px] h-56 sm:h-[380px] rounded-full opacity-14 animate-pulse-glow"
              style={{ background: 'radial-gradient(circle, #ff3d8a, transparent 68%)', animationDelay: '2s', transition: 'transform 0.1s ease-out' }} />
            <div className="absolute top-1/2 right-1/3 w-40 sm:w-64 h-40 sm:h-64 rounded-full opacity-10 animate-pulse-glow"
              style={{ background: 'radial-gradient(circle, #00e5ff, transparent 68%)', animationDelay: '4s' }} />
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, var(--background))' }} />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

              {/* Left */}
              <div className="space-y-7 order-2 lg:order-1">
                <div className="animate-fade-in" style={{ animationDelay: '0.05s' }}>
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                    <Sparkles className="w-3 h-3" /> Next-Generation Gaming Platform
                  </span>
                </div>

                <div className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
                  <h1 className="font-black text-white leading-[0.95]" style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', letterSpacing: '-0.035em' }}>
                    Sewa<br />
                    <span className="text-shimmer">PS Gaming</span><br />
                    Premium.
                  </h1>
                </div>

                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md animate-fade-in" style={{ animationDelay: '0.28s' }}>
                  Rasakan pengalaman gaming premium dengan konsol generasi terbaru. Ribuan judul game, sewa fleksibel, pengiriman ke pintu Anda.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.38s' }}>
                  <button className="btn-primary px-7 h-12 text-sm gap-2.5 justify-center" data-hover>
                    Mulai Sekarang <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="btn-ghost px-7 h-12 text-sm justify-center" data-hover>
                    Lihat Katalog
                  </button>
                </div>

                {/* Stats */}
                <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-[rgba(124,111,255,0.15)] animate-fade-in" style={{ animationDelay: '0.48s' }}>
                  <StatItem value={500} suffix="+"  label="Game Library"  active={statsVisible} />
                  <StatItem value={10}  suffix="K+" label="Happy Users"   active={statsVisible} />
                  <StatItem value={24}  suffix="/7" label="Support"       active={statsVisible} />
                </div>
              </div>

              {/* Right: hero card */}
              <div className="flex items-center justify-center order-1 lg:order-2 animate-fade-in" style={{ animationDelay: '0.22s' }}>
                <div className="relative flex items-center justify-center w-full max-w-xs mx-auto">
                  {/* Spinning rings (desktop only) */}
                  <div className="hidden sm:block absolute w-[320px] h-[320px] rounded-full border border-[rgba(124,111,255,0.1)] animate-spin-slow pointer-events-none" />
                  <div className="hidden sm:block absolute w-[260px] h-[260px] rounded-full border border-[rgba(255,61,138,0.07)] animate-spin-rev pointer-events-none" />

                  {/* Glow */}
                  <div className="absolute w-44 h-44 rounded-full blur-3xl opacity-35 pointer-events-none" style={{ background: 'linear-gradient(135deg,#7c6fff,#ff3d8a)' }} />

                  {/* Floating card */}
                  <div className="relative z-10 animate-float-slow">
                    <div className="absolute inset-0 rounded-3xl blur-2xl opacity-45" style={{ background: 'linear-gradient(135deg,#7c6fff,#ff3d8a)' }} />
                    <div className="relative glass-card rounded-3xl border border-[rgba(124,111,255,0.22)] p-7 sm:p-8 w-56 sm:w-64">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c6fff,#ff3d8a)' }}>
                          <Gamepad2 className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-white">PlayStation 5</p>
                          <p className="text-xs text-muted-foreground">Available Now</p>
                        </div>
                        <div className="flex items-center justify-center gap-0.5">
                          {[...Array(5)].map((_,i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                          <span className="text-[10px] text-muted-foreground ml-1">5.0</span>
                        </div>
                        {/* Live viewer count */}
                        <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                          </span>
                          12 orang melihat ini
                        </div>
                        <div className="px-4 py-2 rounded-xl text-sm font-bold text-white" style={{ background: 'rgba(124,111,255,0.17)', border: '1px solid rgba(124,111,255,0.28)' }}>
                          IDR 150K/hari
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating badges */}
                  <div className="absolute top-2 right-0 sm:-right-2 z-20 glass-card px-3 py-1.5 rounded-xl border border-[rgba(0,229,255,0.2)]">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
                      </span>
                      <span className="text-[11px] font-semibold text-white whitespace-nowrap">Online Now</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 sm:-left-2 z-20 glass-card px-3 py-1.5 rounded-xl border border-[rgba(255,61,138,0.2)]">
                    <div className="flex items-center gap-1.5">
                      <Trophy className="w-3 h-3 text-amber-400" />
                      <span className="text-[11px] font-semibold text-white whitespace-nowrap">#1 Gaming Rental</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            GAME MARQUEE
        ═════════════════════════ */}
        <div className="border-y border-[rgba(124,111,255,0.1)] overflow-hidden py-4 bg-[rgba(124,111,255,0.025)]">
          <div className="flex">
            <div className="flex gap-4 animate-marquee flex-shrink-0">
              {[...GAMES, ...GAMES].map((g, i) => (
                <span key={i} className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(124,111,255,0.12)] bg-[rgba(124,111,255,0.04)] flex-shrink-0 text-xs font-medium text-muted-foreground whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: i%3===0?'#7c6fff':i%3===1?'#ff3d8a':'#00e5ff' }} />
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ═════════════════════════
            CONSOLES
        ═════════════════════════ */}
        <section id="konsol" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(124,111,255,0.4),transparent)' }} />

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
              <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">Pilihan Konsol</span>
              <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                Gaming Tanpa <span className="text-gradient-primary">Batas</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">Koleksi konsol terbaru, kondisi prima, spesifikasi terdepan</p>
            </div>

            {/* Tab selector */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide justify-start sm:justify-center">
              {consoles.map((c, i) => (
                <button key={i} onClick={() => setActiveTab(i)} data-hover
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition-smooth flex-shrink-0"
                  style={activeTab===i ? { background:`${c.accent}22`, border:`1px solid ${c.accent}44`, color:c.accent } : { background:'rgba(255,255,255,0.03)', border:'1px solid transparent', color:'var(--muted-foreground)' }}>
                  {c.name}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {consoles.map((c, i) => (
                <TiltCard key={i} className={`glass-card rounded-2xl overflow-hidden flex flex-col border border-[rgba(255,255,255,0.05)] ${activeTab===i ? 'lg:scale-[1.03]' : ''}`}>
                  {/* Gradient header */}
                  <div className={`relative h-44 sm:h-48 bg-gradient-to-br ${c.gradient} overflow-hidden flex-shrink-0`}>
                    <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
                    {/* Badge */}
                    <span className="absolute top-3.5 right-3.5 text-[11px] font-bold text-white bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">{c.badge}</span>
                    {/* Live viewers */}
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-70" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
                      </span>
                      <span className="text-[10px] font-medium text-white">{c.viewers} melihat</span>
                    </div>
                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Gamepad2 className="w-20 h-20 text-white/25" />
                    </div>
                    {/* Price overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                      <span className="text-2xl font-black text-white">IDR {c.priceDay}K</span>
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
                          <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color:c.accent }} />
                          {s}
                        </li>
                      ))}
                    </ul>
                    <button data-hover className="w-full h-11 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-smooth"
                      style={{ background:`${c.accent}18`, border:`1px solid ${c.accent}35` }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background=`${c.accent}35`; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background=`${c.accent}18`; }}>
                      Sewa Sekarang <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            CARA KERJA
        ═════════════════════════ */}
        <section id="cara-kerja" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(0,229,255,0.35),transparent)' }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background:'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,229,255,0.04), transparent)' }} />

          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
              <span className="text-[11px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-4 py-2 rounded-full border border-accent/20 inline-block">Cara Kerja</span>
              <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                Mudah dalam <span className="text-gradient-blue">3 Langkah</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">Dari pemesanan hingga gaming — semua dalam hitungan menit</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 relative">
              {/* Connector lines (desktop only) */}
              <div className="hidden sm:block absolute top-9 left-1/3 right-1/3 h-px" style={{ background:'linear-gradient(90deg, rgba(124,111,255,0.5), rgba(0,229,255,0.5))' }} />

              {steps.map(({ n, Icon, title, desc }, i) => (
                <div key={i} className="text-center space-y-4" data-observe>
                  <div className="relative inline-flex flex-col items-center">
                    {/* Step number ring */}
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto relative z-10"
                        style={{ background: i===0?'linear-gradient(135deg,#7c6fff,#9b59ff)':i===1?'linear-gradient(135deg,#ff3d8a,#ff6b6b)':'linear-gradient(135deg,#00e5ff,#00b4cc)', boxShadow: i===0?'0 0 24px rgba(124,111,255,0.4)':i===1?'0 0 24px rgba(255,61,138,0.4)':'0 0 24px rgba(0,229,255,0.4)' }}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white bg-[rgba(9,9,26,0.9)] border border-[rgba(124,111,255,0.3)]">{n}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-white">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            PACKAGES — with billing toggle
        ═════════════════════════ */}
        <section id="paket" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(255,61,138,0.4),transparent)' }} />

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14 space-y-5" data-observe>
              <span className="text-[11px] font-bold tracking-widest uppercase text-secondary bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 inline-block">Paket Harga</span>
              <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                Harga untuk <span className="text-gradient-pink">Semua</span>
              </h2>

              {/* Billing toggle */}
              <div className="flex items-center justify-center gap-4">
                <div className="toggle-pill">
                  <button onClick={() => setBilling('hari')} data-hover className={`toggle-option ${billing==='hari'?'active':''}`}>Per Hari</button>
                  <button onClick={() => setBilling('minggu')} data-hover className={`toggle-option ${billing==='minggu'?'active':''}`}>Per Minggu</button>
                </div>
                {billing==='minggu' && (
                  <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2.5 py-1 rounded-full border border-green-400/20 animate-scale-in">
                    Hemat ~20%
                  </span>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {packages.map((pkg, i) => {
                const { Icon } = pkg;
                const displayPrice = billing==='minggu' && pkg.priceWeek ? `IDR ${pkg.priceWeek}K` : `IDR ${pkg.priceDay}K`;
                const perLabel = billing==='minggu' ? 'Per minggu' : 'Per sesi';
                return (
                  <div key={i} className={`relative ${pkg.popular ? 'lg:-mt-3 lg:mb-3' : ''}`} data-observe>
                    {pkg.popular ? (
                      <div className="gradient-border h-full">
                        <div className="relative h-full rounded-2xl flex flex-col p-7 space-y-6" style={{ background:'var(--card)', backdropFilter:'blur(24px)' }}>
                          {/* Badge */}
                          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-black text-white" style={{ background:'linear-gradient(135deg,#7c6fff,#ff3d8a)' }}>
                              <Star className="w-3 h-3 fill-white" /> Pilihan Terbaik
                            </span>
                          </div>

                          <div className="flex items-center gap-3 pt-2">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:'linear-gradient(135deg,#7c6fff,#ff3d8a)' }}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
                              <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-4xl font-black text-white tracking-tight transition-all duration-300">{displayPrice}</p>
                            <p className="text-xs text-muted-foreground mt-1">{perLabel}</p>
                          </div>

                          <ul className="space-y-3 flex-grow">
                            {pkg.features.map((f, j) => (
                              <li key={j} className="flex items-center gap-3 text-sm text-[rgba(238,238,255,0.85)]">
                                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />{f}
                              </li>
                            ))}
                          </ul>
                          <button className="btn-primary w-full h-12 text-sm justify-center" data-hover>Pesan Sekarang</button>
                        </div>
                      </div>
                    ) : (
                      <TiltCard className="glass-card h-full rounded-2xl flex flex-col p-7 space-y-6 border border-[rgba(255,255,255,0.06)]">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(124,111,255,0.1)] border border-[rgba(124,111,255,0.18)]">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
                            <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-4xl font-black text-white tracking-tight transition-all duration-300">{displayPrice}</p>
                          <p className="text-xs text-muted-foreground mt-1">{perLabel}</p>
                        </div>
                        <ul className="space-y-3 flex-grow">
                          {pkg.features.map((f, j) => (
                            <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-muted-foreground" />{f}
                            </li>
                          ))}
                        </ul>
                        <button className="btn-ghost w-full h-12 text-sm justify-center" data-hover>Pilih Paket</button>
                      </TiltCard>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            FEATURES
        ═════════════════════════ */}
        <section id="keunggulan" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(0,229,255,0.4),transparent)' }} />

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
              <span className="text-[11px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-4 py-2 rounded-full border border-accent/20 inline-block">Mengapa PlayHub?</span>
              <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                Keunggulan <span className="text-gradient-blue">Premium</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">Standar kualitas internasional yang membedakan kami dari yang lain</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map(({ Icon, title, color, desc }, i) => (
                <TiltCard key={i} className="glass-card group rounded-2xl p-7 space-y-5 border border-[rgba(255,255,255,0.05)] hover:border-[rgba(124,111,255,0.22)] transition-smooth cursor-default">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background:`${color}14`, border:`1px solid ${color}22` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-white">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold transition-smooth" style={{ color }}>
                    Pelajari lebih lanjut <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Trust badges strip */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl border border-[rgba(124,111,255,0.1)] bg-[rgba(124,111,255,0.03)]">
              {[
                { Icon: Shield,    label: 'Bergaransi',       sub: 'Asuransi penuh' },
                { Icon: Truck,     label: 'Antar ke Rumah',   sub: 'Same-day delivery' },
                { Icon: TrendingUp,label: '99.8% Uptime',     sub: 'Selalu tersedia' },
                { Icon: Bell,      label: 'Support 24/7',     sub: 'Respon < 5 menit' },
              ].map(({ Icon, label, sub }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(124,111,255,0.1)] border border-[rgba(124,111,255,0.15)]">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white leading-tight">{label}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            TESTIMONIALS
        ═════════════════════════ */}
        <section id="testimoni" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(124,111,255,0.4),transparent)' }} />

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-4" data-observe>
              <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">Testimoni</span>
              <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                Yang Mereka <span className="text-gradient-primary">Katakan</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">Lebih dari 10.000 gamer puas mempercayakan gaming premium kepada kami</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <TiltCard key={i} className="glass-card rounded-2xl p-6 space-y-4 border border-[rgba(255,255,255,0.05)] hover:border-[rgba(124,111,255,0.2)] transition-smooth" data-observe>
                  <div className="flex items-center gap-0.5">
                    {[...Array(t.rating)].map((_,j) => <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm text-[rgba(238,238,255,0.8)] leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-[rgba(255,255,255,0.05)]">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black text-white flex-shrink-0" style={{ background:`linear-gradient(135deg,${t.color},${t.color}70)` }}>
                      {t.avatar}
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="font-semibold text-sm text-white truncate">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Aggregate stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-12 pt-12 border-t border-[rgba(124,111,255,0.1)]">
              {[
                { Icon: Users, value:'10K+', label:'Pengguna Aktif' },
                { Icon: Trophy, value:'500+', label:'Judul Game' },
                { Icon: Star, value:'4.9/5', label:'Rating Rata-rata' },
                { Icon: Headphones, value:'24/7', label:'Customer Support' },
              ].map(({ Icon, value, label }, i) => (
                <div key={i} className="text-center space-y-2" data-observe>
                  <div className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center bg-[rgba(124,111,255,0.1)] border border-[rgba(124,111,255,0.15)]">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-black text-xl text-white">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════
            CTA
        ═════════════════════════ */}
        <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12">
          <div className="absolute top-0 inset-x-0 h-px" style={{ background:'linear-gradient(90deg,transparent,rgba(124,111,255,0.4),transparent)' }} />
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0" style={{ background:'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(124,111,255,0.07), rgba(255,61,138,0.04), transparent)' }} />
          </div>

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="gradient-border rounded-3xl">
              <div className="rounded-3xl px-6 py-10 sm:px-12 sm:py-14 space-y-8" style={{ background:'rgba(9,9,26,0.92)', backdropFilter:'blur(24px)' }}>
                <div className="space-y-4" data-observe>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">Mulai Sekarang</span>
                  <h2 className="font-black text-white" style={{ fontSize:'clamp(2rem,5vw,3.5rem)', letterSpacing:'-0.025em', lineHeight:1.1 }}>
                    Siap <span className="text-shimmer">Level Up</span>?
                  </h2>
                  <p className="text-base sm:text-lg text-muted-foreground">
                    Dapatkan <strong className="text-white">diskon 20%</strong> untuk booking pertama. Support siap 24/7 untuk Anda.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button className="btn-primary px-8 h-12 text-sm gap-2.5 justify-center" data-hover>Pesan Sekarang <ArrowRight className="w-4 h-4" /></button>
                  <button className="btn-ghost px-8 h-12 text-sm gap-2 justify-center" data-hover>Chat WhatsApp <Phone className="w-4 h-4" /></button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                  {[
                    { Icon: MapPin, title: 'Lokasi Kami', detail: 'Jl. Gaming No. 123, Jakarta Selatan' },
                    { Icon: Phone,  title: 'Hubungi Kami', detail: '+62 812 3456 7890' },
                  ].map(({ Icon, title, detail }, i) => (
                    <div key={i} className="flex items-center gap-3 text-left">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(124,111,255,0.1)] border border-[rgba(124,111,255,0.2)]">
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

        {/* ═════════════════════════
            FOOTER
        ═════════════════════════ */}
        <footer className="border-t border-[rgba(124,111,255,0.1)] px-4 sm:px-6 lg:px-12 pt-14 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
              <div className="space-y-4 sm:col-span-2 lg:col-span-1">
                <a href="#" className="flex items-center gap-2.5" data-hover style={{ minHeight:'auto', minWidth:'auto' }}>
                  <div className="relative w-9 h-9 flex-shrink-0">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-60 blur-sm" />
                    <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Gamepad2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <span className="font-black text-white">Play<span className="text-gradient-primary">Hub</span></span>
                </a>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">Platform rental gaming terpercaya dengan standar kualitas premium dan pengalaman gaming terbaik di Indonesia.</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_,i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                  <span className="text-xs text-muted-foreground ml-2">4.9/5 · 2.000+ review</span>
                </div>
              </div>

              {[
                { title:'Produk',      links:['PlayStation 5','PS5 Slim','PlayStation 4','Bundle Paket'] },
                { title:'Perusahaan',  links:['Tentang Kami','Blog','Karir','Press'] },
                { title:'Legal',       links:['Privacy Policy','Terms of Service','Contact','FAQ'] },
              ].map(col => (
                <div key={col.title} className="space-y-4">
                  <p className="font-semibold text-sm text-white">{col.title}</p>
                  <ul className="space-y-2.5">
                    {col.links.map(link => (
                      <li key={link}>
                        <a href="#" data-hover className="text-sm text-muted-foreground hover:text-white transition-smooth inline-flex items-center gap-1 group" style={{ minHeight:'auto', minWidth:'auto' }}>
                          {link}
                          <ChevronRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-smooth" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-[rgba(255,255,255,0.05)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground text-center sm:text-left">© 2024 PlayHub. Semua hak cipta dilindungi. Bermain dengan aman.</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
                </span>
                Semua sistem berjalan normal
              </p>
            </div>
          </div>
        </footer>

        {/* ═════════════════════════
            MOBILE STICKY BOTTOM BAR
        ═════════════════════════ */}
        <div className={`mobile-sticky-bar ${stickyVisible ? 'visible' : ''}`}>
          <div className="flex gap-3">
            <button className="btn-primary flex-1 h-12 text-sm gap-2 justify-center" data-hover>
              Pesan Sekarang <ArrowRight className="w-4 h-4" />
            </button>
            <button className="btn-ghost h-12 px-4 text-sm" data-hover>
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>

      </main>
    </>
  );
}
