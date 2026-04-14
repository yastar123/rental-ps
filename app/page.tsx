'use client';

import { useState, useEffect, useRef } from 'react';
import { Gamepad2, Zap, Shield, Clock, MapPin, Phone, Star, ArrowRight, ChevronRight, Sparkles, Trophy, Users, Headphones, CheckCircle2, Play } from 'lucide-react';

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCounter({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCountUp(value, 1800, start);
  return (
    <div className="text-center group">
      <div className="text-3xl md:text-4xl font-black tracking-tight text-white mb-1">
        <span className="text-gradient-primary">{count}{suffix}</span>
      </div>
      <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{label}</div>
    </div>
  );
}

const GAMES = [
  'Spider-Man 2', 'God of War', 'Horizon FW', 'Gran Turismo 7',
  'Final Fantasy XVI', 'Resident Evil 4', 'Baldur\'s Gate 3', 'Armored Core VI',
  'Star Wars Jedi', 'Elden Ring', 'Hogwarts Legacy', 'Cyberpunk 2077',
  'The Last of Us II', 'Ghost of Tsushima', 'Demon\'s Souls', 'Returnal',
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeConsole, setActiveConsole] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === statsRef.current) setStatsVisible(true);
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('[data-observe]').forEach((el) => observer.observe(el));
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const consoles = [
    {
      id: 1,
      name: 'PlayStation 5',
      subtitle: 'Next-Gen Performance',
      specs: ['4K Gaming @ 120fps', 'Ray Tracing Canggih', 'SSD Ultra-Cepat', 'DualSense Haptic'],
      price: 150,
      badge: 'Terbaru',
      badgeColor: 'bg-primary',
      accentColor: '#6c63ff',
      gradient: 'from-violet-600 via-purple-600 to-indigo-700',
      glowClass: 'glass-card-glow-blue',
    },
    {
      id: 2,
      name: 'PS5 Slim',
      subtitle: 'Compact Premium Edition',
      specs: ['Performa PS5 Penuh', 'Desain Ramping', 'Hemat Ruang', 'Efisiensi Tinggi'],
      price: 140,
      badge: 'Populer',
      badgeColor: 'bg-secondary',
      accentColor: '#ff3d8a',
      gradient: 'from-pink-600 via-rose-500 to-red-600',
      glowClass: 'glass-card-glow-pink',
    },
    {
      id: 3,
      name: 'PlayStation 4',
      subtitle: 'Classic Gaming Power',
      specs: ['Gaming 1080p-1440p', 'Ribuan Judul Game', 'Harga Terjangkau', 'Proven Reliability'],
      price: 80,
      badge: 'Value Pick',
      badgeColor: 'bg-amber-500',
      accentColor: '#00e5ff',
      gradient: 'from-cyan-600 via-teal-500 to-blue-600',
      glowClass: 'glass-card-glow-cyan',
    },
  ];

  const packages = [
    {
      name: 'Casual Play',
      duration: '4 Jam',
      price: 'IDR 150K',
      features: ['1 Konsol Pilihan', '2 Controller', 'Pilih Game Sendiri', 'Basic Support'],
      popular: false,
      icon: Play,
    },
    {
      name: 'Gaming Session',
      duration: '24 Jam',
      price: 'IDR 350K',
      features: ['1 Konsol Premium', 'Game Tak Terbatas', 'Snack Gratis', 'Support 24/7', 'Pengiriman Gratis'],
      popular: true,
      icon: Trophy,
    },
    {
      name: 'Full Experience',
      duration: 'Fleksibel',
      price: 'IDR 699K',
      features: ['Multi Konsol', 'Semua Game', 'Setup Gratis', 'Priority Support', 'Bebas Maintenance'],
      popular: false,
      icon: Sparkles,
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Teknologi Terkini',
      description: 'Konsol generasi terbaru dengan performa gaming 4K dan visual yang menakjubkan. Selalu terupdate dengan unit terbaru.',
      color: '#6c63ff',
    },
    {
      icon: Shield,
      title: 'Terlindungi Penuh',
      description: 'Asuransi lengkap dan sistem keamanan premium untuk ketenangan pikiran Anda. Kami jaga setiap perangkat dengan ketat.',
      color: '#ff3d8a',
    },
    {
      icon: Clock,
      title: 'Sewa Fleksibel',
      description: 'Booking online mudah dengan pengiriman cepat atau ambil di toko. Pilih durasi sesuai kebutuhan tanpa biaya tersembunyi.',
      color: '#00e5ff',
    },
  ];

  const testimonials = [
    {
      name: 'Rizky Pratama',
      role: 'Hardcore Gamer',
      text: 'Pelayanan luar biasa! PS5-nya dalam kondisi sempurna dan game library-nya sangat lengkap. Sudah langganan 6 bulan!',
      rating: 5,
      avatar: 'RP',
      color: '#6c63ff',
    },
    {
      name: 'Sinta Dewi',
      role: 'Casual Player',
      text: 'Pertama kali nyoba sewa dan langsung ketagihan. Harganya terjangkau dan konsol datang bersih + terawat. Recommended banget!',
      rating: 5,
      avatar: 'SD',
      color: '#ff3d8a',
    },
    {
      name: 'Andi Firmansyah',
      role: 'Content Creator',
      text: 'Pilihan game-nya gila banget! Spider-Man 2, God of War, semuanya ada. Support-nya juga fast response 24 jam.',
      rating: 5,
      avatar: 'AF',
      color: '#00e5ff',
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">

      {/* ── Navigation ── */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-[rgba(5,5,8,0.85)] backdrop-blur-2xl border-b border-[rgba(108,99,255,0.15)] shadow-2xl shadow-black/50'
          : 'py-5 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-80 blur-sm group-hover:blur-md transition-smooth"></div>
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Gamepad2 className="w-4.5 h-4.5 text-white" />
              </div>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Play<span className="text-gradient-primary">Hub</span></span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {['Konsol', 'Paket', 'Keunggulan', 'Testimoni'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-white rounded-lg hover:bg-white/5 transition-smooth"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="btn-primary px-5 h-10 text-sm gap-2">
            Pesan Sekarang <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">

        {/* Grid background */}
        <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none"></div>

        {/* Gradient orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 animate-pulse-glow" style={{ background: 'radial-gradient(circle, #6c63ff, transparent 70%)' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 animate-pulse-glow" style={{ background: 'radial-gradient(circle, #ff3d8a, transparent 70%)', animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full opacity-10 animate-pulse-glow" style={{ background: 'radial-gradient(circle, #00e5ff, transparent 70%)', animationDelay: '3s' }}></div>
        </div>

        {/* Radial fade overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 60%, transparent, var(--background) 80%)' }}></div>

        <div className="max-w-7xl w-full mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center relative z-10 pb-20">

          {/* Left content */}
          <div className="space-y-8">
            <div className="animate-fade-in" style={{ animationDelay: '0.05s' }}>
              <span className="inline-flex items-center gap-2 text-label text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <Sparkles className="w-3 h-3" />
                Next-Generation Gaming Platform
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-display-2xl text-white animate-fade-in" style={{ animationDelay: '0.15s' }}>
                Sewa
              </h1>
              <h1 className="text-display-2xl animate-fade-in" style={{ animationDelay: '0.25s' }}>
                <span className="text-shimmer">PS Gaming</span>
              </h1>
              <h1 className="text-display-2xl text-white animate-fade-in" style={{ animationDelay: '0.35s' }}>
                Premium.
              </h1>
            </div>

            <p className="text-body-lg text-muted-foreground max-w-md animate-fade-in leading-relaxed" style={{ animationDelay: '0.45s' }}>
              Rasakan pengalaman bermain game premium dengan konsol generasi terbaru. Ribuan judul game menanti dengan sistem sewa fleksibel dan terjangkau.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: '0.55s' }}>
              <button className="btn-primary px-8 h-12 text-sm gap-2.5">
                Mulai Sekarang <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-ghost px-8 h-12 text-sm">
                Lihat Katalog
              </button>
            </div>

            {/* Stats row */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 pt-8 border-t border-[rgba(108,99,255,0.15)] animate-fade-in" style={{ animationDelay: '0.65s' }}>
              <StatCounter value={500} suffix="+" label="Game Library" start={statsVisible} />
              <StatCounter value={10} suffix="K+" label="Happy Users" start={statsVisible} />
              <StatCounter value={24} suffix="/7" label="Support" start={statsVisible} />
            </div>
          </div>

          {/* Right visual */}
          <div className="relative h-[480px] flex items-center justify-center">
            {/* Outer ring */}
            <div className="absolute w-[380px] h-[380px] rounded-full border border-[rgba(108,99,255,0.15)] animate-spin-slow"></div>
            <div className="absolute w-[320px] h-[320px] rounded-full border border-[rgba(255,61,138,0.1)] animate-spin-slow-reverse"></div>
            <div className="absolute w-[260px] h-[260px] rounded-full border border-[rgba(0,229,255,0.08)]"></div>

            {/* Orbital dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <div
                key={i}
                className="absolute w-[380px] h-[380px] rounded-full animate-spin-slow"
                style={{ animationDuration: `${20 + i * 3}s`, animationDirection: i % 2 === 0 ? 'normal' : 'reverse' }}
              >
                <div
                  className="absolute w-2.5 h-2.5 rounded-full"
                  style={{
                    background: ['#6c63ff', '#ff3d8a', '#00e5ff', '#6c63ff', '#ff3d8a', '#00e5ff'][i],
                    top: '0%',
                    left: '50%',
                    transform: `translateX(-50%) rotate(${deg}deg) translateY(-190px) rotate(-${deg}deg)`,
                    boxShadow: `0 0 10px ${['#6c63ff', '#ff3d8a', '#00e5ff', '#6c63ff', '#ff3d8a', '#00e5ff'][i]}`,
                  }}
                ></div>
              </div>
            ))}

            {/* Center card */}
            <div className="relative animate-float-slow z-10">
              <div className="absolute inset-0 rounded-3xl blur-2xl opacity-60" style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}></div>
              <div className="relative glass-card p-8 rounded-3xl border border-[rgba(108,99,255,0.3)]">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                    <Gamepad2 className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">PlayStation 5</p>
                    <p className="text-sm text-muted-foreground">Available Now</p>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">5.0</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: 'rgba(108,99,255,0.2)', border: '1px solid rgba(108,99,255,0.3)' }}>
                    IDR 150K/hari
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute top-8 right-4 glass-card px-3 py-2 rounded-xl border border-[rgba(0,229,255,0.2)] animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs font-medium text-white">Online Now</span>
              </div>
            </div>
            <div className="absolute bottom-16 left-4 glass-card px-3 py-2 rounded-xl border border-[rgba(255,61,138,0.2)] animate-fade-in" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-medium text-white">#1 Gaming Rental</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, var(--background))' }}></div>
      </section>

      {/* ── Game Marquee ── */}
      <section className="py-10 border-y border-[rgba(108,99,255,0.1)] overflow-hidden bg-[rgba(108,99,255,0.03)] relative">
        <div className="flex">
          <div className="flex gap-6 animate-marquee-left flex-shrink-0">
            {[...GAMES, ...GAMES].map((game, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-2 rounded-full border border-[rgba(108,99,255,0.15)] bg-[rgba(108,99,255,0.05)] flex-shrink-0">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: i % 3 === 0 ? '#6c63ff' : i % 3 === 1 ? '#ff3d8a' : '#00e5ff' }}></div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{game}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Console Section ── */}
      <section id="konsol" className="relative py-32 px-6 md:px-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.4), transparent)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-5" data-observe>
            <span className="text-label text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
              Pilihan Konsol
            </span>
            <h2 className="text-display-xl text-white">
              Gaming Tanpa <span className="text-gradient-primary">Batas</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Koleksi konsol terbaru kami dengan kondisi prima dan spesifikasi terdepan siap menemani sesi gaming terbaik Anda
            </p>
          </div>

          {/* Console tabs */}
          <div className="flex justify-center gap-2 mb-12">
            {consoles.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActiveConsole(i)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-smooth ${
                  activeConsole === i
                    ? 'text-white border'
                    : 'text-muted-foreground hover:text-white bg-[rgba(255,255,255,0.03)] border border-transparent hover:border-[rgba(108,99,255,0.2)]'
                }`}
                style={activeConsole === i ? {
                  background: `${c.accentColor}20`,
                  borderColor: `${c.accentColor}40`,
                  color: c.accentColor,
                } : {}}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {consoles.map((console, idx) => (
              <div
                key={console.id}
                className={`group relative h-full transition-all duration-500 ${activeConsole === idx ? 'md:scale-105' : ''}`}
                data-observe
              >
                <div className={`glass-card ${console.glowClass} overflow-hidden h-full flex flex-col rounded-2xl border border-[rgba(255,255,255,0.06)]`}>

                  {/* Card header gradient */}
                  <div className={`relative h-52 bg-gradient-to-br ${console.gradient} overflow-hidden`}>
                    {/* Noise texture */}
                    <div className="absolute inset-0 opacity-10" style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    }}></div>

                    {/* Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`text-xs font-bold text-white ${console.badgeColor} px-3 py-1.5 rounded-full`}>
                        {console.badge}
                      </span>
                    </div>

                    {/* Console icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <div className="absolute inset-0 blur-2xl rounded-full" style={{ background: 'rgba(255,255,255,0.2)', transform: 'scale(1.5)' }}></div>
                        <Gamepad2 className="w-24 h-24 text-white/40 group-hover:text-white/60 transition-smooth relative z-10 drop-shadow-2xl" />
                      </div>
                    </div>

                    {/* Price overlay */}
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="text-2xl font-black text-white drop-shadow-lg">IDR {console.price}K</span>
                      <span className="text-white/70 text-sm ml-1">/hari</span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-col flex-grow p-6 space-y-5">
                    <div>
                      <h3 className="text-heading-sm text-white font-bold">{console.name}</h3>
                      <p className="text-body-sm text-muted-foreground mt-1">{console.subtitle}</p>
                    </div>

                    <ul className="space-y-2.5 flex-grow">
                      {console.specs.map((spec, i) => (
                        <li key={i} className="flex items-center gap-3 text-body-sm text-muted-foreground group-hover:text-[rgba(240,240,255,0.8)] transition-smooth">
                          <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: console.accentColor }} />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      className="w-full h-11 rounded-xl text-sm font-semibold text-white transition-smooth flex items-center justify-center gap-2 group/btn"
                      style={{
                        background: `linear-gradient(135deg, ${console.accentColor}30, ${console.accentColor}15)`,
                        border: `1px solid ${console.accentColor}40`,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = `linear-gradient(135deg, ${console.accentColor}50, ${console.accentColor}30)`;
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 4px 20px ${console.accentColor}30`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = `linear-gradient(135deg, ${console.accentColor}30, ${console.accentColor}15)`;
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                      }}
                    >
                      Sewa Sekarang <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages Section ── */}
      <section id="paket" className="relative py-32 px-6 md:px-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,61,138,0.4), transparent)' }}></div>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(255,61,138,0.04), transparent)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-5" data-observe>
            <span className="text-label text-secondary bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 inline-block">
              Paket Harga
            </span>
            <h2 className="text-display-xl text-white">
              Harga untuk <span className="text-gradient-pink">Semua</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan dan preferensi gaming Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-center">
            {packages.map((pkg, idx) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={idx}
                  className={`relative transition-smooth ${pkg.popular ? 'md:-mt-4 md:mb-4' : ''}`}
                  data-observe
                >
                  {pkg.popular ? (
                    <div className="gradient-border">
                      <div className="relative rounded-2xl overflow-hidden" style={{ background: 'var(--card)' }}>
                        {/* Popular tag */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                            <Star className="w-3 h-3 fill-white" /> Pilihan Terbaik
                          </span>
                        </div>

                        <div className="p-8 pt-10 space-y-7">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6c63ff, #ff3d8a)' }}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-xl text-white">{pkg.name}</h3>
                              <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                            </div>
                          </div>

                          <div>
                            <div className="text-4xl font-black text-white tracking-tight">{pkg.price}</div>
                            <p className="text-xs text-muted-foreground mt-1">Per sesi penggunaan</p>
                          </div>

                          <ul className="space-y-3">
                            {pkg.features.map((f, i) => (
                              <li key={i} className="flex items-center gap-3 text-sm text-[rgba(240,240,255,0.8)]">
                                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>

                          <button className="btn-primary w-full h-12 text-sm justify-center">
                            Pesan Sekarang
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="glass-card rounded-2xl h-full p-8 space-y-7 border border-[rgba(255,255,255,0.06)]">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)]">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-white">{pkg.name}</h3>
                          <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                        </div>
                      </div>

                      <div>
                        <div className="text-4xl font-black text-white tracking-tight">{pkg.price}</div>
                        <p className="text-xs text-muted-foreground mt-1">Per sesi penggunaan</p>
                      </div>

                      <ul className="space-y-3">
                        {pkg.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <span>{f}</span>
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

      {/* ── Features Section ── */}
      <section id="keunggulan" className="relative py-32 px-6 md:px-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.4), transparent)' }}></div>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,229,255,0.03), transparent)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-5" data-observe>
            <span className="text-label text-accent bg-accent/10 px-4 py-2 rounded-full border border-accent/20 inline-block">
              Mengapa PlayHub?
            </span>
            <h2 className="text-display-xl text-white">
              Keunggulan <span className="text-gradient-blue">Premium</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Layanan gaming rental terbaik dengan standar kualitas internasional yang membedakan kami dari yang lain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="group glass-card rounded-2xl p-8 space-y-6 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(108,99,255,0.3)] transition-smooth cursor-default" data-observe>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-smooth"
                    style={{
                      background: `${feature.color}15`,
                      border: `1px solid ${feature.color}25`,
                    }}
                  >
                    <Icon className="w-6 h-6 transition-smooth" style={{ color: feature.color }} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-heading-sm text-white">{feature.title}</h3>
                    <p className="text-body text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium transition-smooth" style={{ color: feature.color }}>
                    <span>Pelajari lebih lanjut</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials Section ── */}
      <section id="testimoni" className="relative py-32 px-6 md:px-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.4), transparent)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-5" data-observe>
            <span className="text-label text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
              Testimoni
            </span>
            <h2 className="text-display-xl text-white">
              Yang Mereka <span className="text-gradient-primary">Katakan</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Lebih dari 10.000 gamer puas yang telah merasakan pengalaman gaming premium bersama PlayHub
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-7 space-y-5 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(108,99,255,0.25)] transition-smooth" data-observe>
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-body text-[rgba(240,240,255,0.8)] leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-2 border-t border-[rgba(255,255,255,0.05)]">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-green-400 ml-auto flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-[rgba(108,99,255,0.1)]">
            {[
              { icon: Users, value: '10K+', label: 'Pengguna Aktif' },
              { icon: Trophy, value: '500+', label: 'Judul Game' },
              { icon: Star, value: '4.9/5', label: 'Rating Rata-rata' },
              { icon: Headphones, value: '24/7', label: 'Customer Support' },
            ].map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.15)]">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="font-black text-2xl text-white">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="relative py-32 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.4), transparent)' }}></div>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(108,99,255,0.08), rgba(255,61,138,0.04), transparent)' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="gradient-border p-12 md:p-16 rounded-3xl" style={{ background: 'rgba(10,10,18,0.8)' }}>
            <div className="space-y-6 mb-10" data-observe>
              <span className="text-label text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20 inline-block">
                Mulai Sekarang
              </span>
              <h2 className="text-display-xl text-white">
                Siap <span className="text-shimmer">Level Up</span>?
              </h2>
              <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
                Hubungi kami hari ini dan dapatkan <strong className="text-white">diskon 20%</strong> untuk booking pertama Anda. Tim support kami siap membantu 24/7.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12" data-observe>
              <button className="btn-primary px-10 h-14 text-base gap-3">
                Pesan Sekarang <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-ghost px-10 h-14 text-base gap-3">
                Chat WhatsApp <Phone className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 pt-10 border-t border-[rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)] group-hover:bg-[rgba(108,99,255,0.2)] transition-smooth">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm text-white">Lokasi Kami</p>
                  <p className="text-sm text-muted-foreground">Jl. Gaming No. 123, Jakarta Selatan</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-[rgba(108,99,255,0.1)] border border-[rgba(108,99,255,0.2)] group-hover:bg-[rgba(108,99,255,0.2)] transition-smooth">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm text-white">Hubungi Kami</p>
                  <p className="text-sm text-muted-foreground">+62 812 3456 7890</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[rgba(108,99,255,0.1)] px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-14">
            <div className="space-y-5 md:col-span-1">
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="relative w-9 h-9">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-60 blur-sm"></div>
                  <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-white" />
                  </div>
                </div>
                <span className="font-bold text-white">Play<span className="text-gradient-primary">Hub</span></span>
              </div>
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

            {[
              {
                title: 'Produk',
                links: ['PlayStation 5', 'PS5 Slim', 'PlayStation 4', 'Bundle Paket'],
              },
              {
                title: 'Perusahaan',
                links: ['Tentang Kami', 'Blog', 'Karir', 'Press'],
              },
              {
                title: 'Legal',
                links: ['Privacy Policy', 'Terms of Service', 'Contact', 'FAQ'],
              },
            ].map((col) => (
              <div key={col.title} className="space-y-4">
                <p className="font-semibold text-sm text-white">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-white transition-smooth inline-flex items-center gap-1 group">
                        {link}
                        <ChevronRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-smooth" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[rgba(255,255,255,0.05)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 PlayHub. Semua hak cipta dilindungi.
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block"></span>
              Semua sistem berjalan normal
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
