'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, Gamepad2, Zap, Shield, Clock, MapPin, Phone, Star, ArrowRight } from 'lucide-react';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredConsole, setHoveredConsole] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in', 'animate-slide-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-observe]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const consoles = [
    {
      id: 1,
      name: 'PlayStation 5',
      subtitle: 'Next-Generation Performance',
      specs: ['4K Gaming @ 120fps', 'Advanced Ray Tracing', 'Ultra-Fast SSD'],
      price: 'IDR 150K/day',
      badge: 'Latest',
      gradient: 'from-blue-600 via-purple-600 to-pink-600',
    },
    {
      id: 2,
      name: 'PS5 Slim',
      subtitle: 'Premium Compact Edition',
      specs: ['Full PS5 Performance', 'Sleek Design', 'Space-Saving'],
      price: 'IDR 140K/day',
      badge: 'Popular',
      gradient: 'from-cyan-500 via-teal-500 to-blue-600',
    },
    {
      id: 3,
      name: 'PlayStation 4',
      subtitle: 'Classic Gaming Power',
      specs: ['1080p-1440p Gaming', 'Extensive Library', 'Proven Reliability'],
      price: 'IDR 80K/day',
      badge: 'Value Pick',
      gradient: 'from-orange-500 via-amber-500 to-yellow-500',
    },
  ];

  const packages = [
    {
      name: 'Casual Play',
      duration: '4 Jam',
      price: 'IDR 150K',
      features: ['1 Konsol Pilihan', '2 Controller', 'Game Selection', 'Basic Support'],
      popular: false,
    },
    {
      name: 'Gaming Session',
      duration: '24 Jam',
      price: 'IDR 350K',
      features: ['1 Konsol', 'Game Unlimited', 'Free Snacks', '24/7 Support', 'Free Delivery'],
      popular: true,
    },
    {
      name: 'Full Experience',
      duration: 'Flexible',
      price: 'IDR 699K',
      features: ['Multiple Konsol', 'All Games', 'Setup Gratis', 'Priority Support', 'Maintenance Free'],
      popular: false,
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Latest Technology',
      description: 'Next-generation consoles with cutting-edge gaming performance and stunning 4K visuals',
    },
    {
      icon: Shield,
      title: 'Fully Protected',
      description: 'Complete insurance coverage and premium security system for peace of mind',
    },
    {
      icon: Clock,
      title: 'Flexible Rental',
      description: 'Seamless online booking with fast delivery or convenient in-store pickup options',
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-smooth ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/30 shadow-md shadow-black/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer hover:opacity-90 transition-smooth">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary p-0.5">
              <div className="w-full h-full rounded-md bg-background flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-accent" />
              </div>
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">PlayHub</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <a href="#konsol" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth relative group">
              Konsol
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
            </a>
            <a href="#paket" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth relative group">
              Paket
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
            </a>
            <a href="#fitur" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth relative group">
              Keunggulan
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
            </a>
            <Button className="btn-primary px-6 h-10 text-sm font-medium">
              Pesan Sekarang
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden px-6 md:px-12">
        {/* Subtle Background Gradients */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-32 left-1/4 w-96 h-96 bg-primary/12 rounded-full blur-3xl" style={{ animation: 'float-subtle 6s ease-in-out infinite' }}></div>
          <div className="absolute bottom-32 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" style={{ animation: 'float-subtle 7s ease-in-out infinite', animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-10 z-10">
            <div className="inline-block animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="text-label text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                Next-Generation Gaming Platform
              </span>
            </div>

            <div className="space-y-8">
              <h1 className="text-display-2xl text-foreground">
                <span className="block animate-fade-in" style={{ animationDelay: '0.2s' }}>Sewa</span>
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  PS Gaming
                </span>
              </h1>
              <p className="text-body-lg text-muted-foreground max-w-lg animate-fade-in" style={{ animationDelay: '0.4s' }}>
                Rasakan pengalaman bermain game premium dengan konsol terbaru. Ribuan judul game menanti dengan sistem sewa yang fleksibel dan terjangkau.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button className="btn-primary px-8 h-12 text-sm font-medium gap-2">
                Mulai Sekarang <ArrowRight className="w-4 h-4" />
              </Button>
              <Button className="btn-ghost px-8 h-12 text-sm font-medium">
                Jelajahi Katalog
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-border/30 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              {[
                { number: '500+', label: 'Game Library' },
                { number: '10K+', label: 'Happy Users' },
                { number: '24/7', label: 'Support' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-2 group hover:opacity-80 transition-smooth">
                  <p className="text-2xl font-bold text-foreground">{stat.number}</p>
                  <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-[480px] flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Subtle Background Circle */}
              <div className="absolute w-80 h-80 rounded-full bg-primary/15 blur-2xl"></div>
              
              {/* Console Icon */}
              <div className="relative animate-fade-in" style={{ animationDelay: '0.7s' }}>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl rounded-full"></div>
                <div className="relative text-8xl" style={{ animation: 'float-subtle 4s ease-in-out infinite' }}>
                  🎮
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Konsol Section */}
      <section id="konsol" className="relative py-32 px-6 md:px-12 border-t border-border/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-label text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20 inline-block">
              Pilihan Konsol
            </span>
            <h2 className="text-display-xl text-foreground">
              Gaming Tanpa Batas
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Koleksi konsol terbaru kami dengan kondisi prima dan spesifikasi terdepan
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {consoles.map((console, idx) => (
              <div
                key={console.id}
                className="group relative h-full animate-slide-up"
                style={{ animationDelay: `${0.1 * idx}s` }}
                onMouseEnter={() => setHoveredConsole(console.id)}
                onMouseLeave={() => setHoveredConsole(null)}
              >
                <Card className="card-interactive overflow-hidden h-full flex flex-col">
                  {/* Header with Gradient */}
                  <div className={`relative h-48 bg-gradient-to-br ${console.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20"></div>
                    
                    <div className="absolute top-4 right-4 z-10">
                      <span className="text-xs font-semibold text-white bg-primary/80 px-3 py-1 rounded-full">
                        {console.badge}
                      </span>
                    </div>

                    {/* Console Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-15 group-hover:opacity-25 transition-all duration-300">
                      <Gamepad2 className="w-40 h-40 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-grow p-6 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-heading-sm text-foreground">{console.name}</h3>
                      <p className="text-body-sm text-muted-foreground">{console.subtitle}</p>
                    </div>

                    <div className="space-y-2.5 flex-grow">
                      {console.specs.map((spec, i) => (
                        <div key={i} className="flex items-center gap-2 text-body-sm text-muted-foreground group-hover:text-foreground transition-smooth">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-4 border-t border-border/30">
                      <p className="text-2xl font-bold font-mono text-primary">{console.price}</p>
                      <Button className="btn-primary w-full h-10 text-sm font-medium">
                        Sewa Sekarang
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paket Section */}
      <section id="paket" className="relative py-32 px-6 md:px-12 border-t border-border/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-label text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20 inline-block">
              Paket Pilihan
            </span>
            <h2 className="text-display-xl text-foreground">
              Harga untuk Semua
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan dan preferensi Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className="animate-slide-up"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <Card
                  className={`relative overflow-hidden h-full flex flex-col transition-smooth ${
                    pkg.popular
                      ? 'border-2 border-primary/50 bg-gradient-to-br from-card to-card/70 md:scale-105 shadow-lg shadow-primary/15'
                      : 'border border-border/50 hover:border-border/80'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold rounded-lg">
                      Pilihan Populer
                    </div>
                  )}

                  <div className="p-8 space-y-8 flex flex-col flex-grow">
                    {/* Header */}
                    <div className="space-y-2">
                      <h3 className="text-heading-md text-foreground">{pkg.name}</h3>
                      <p className="text-body-sm text-muted-foreground">{pkg.duration}</p>
                    </div>

                    {/* Price */}
                    <div className="space-y-1">
                      <p className="text-4xl font-bold font-mono text-primary">{pkg.price}</p>
                      <p className="text-xs text-muted-foreground">Satu sesi penggunaan</p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 flex-grow">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-body-sm text-muted-foreground">
                          <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${pkg.popular ? 'bg-primary' : 'bg-border'}`}></span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Button */}
                    <Button
                      className={`w-full h-10 text-sm font-medium mt-4 ${
                        pkg.popular
                          ? 'btn-primary'
                          : 'btn-ghost'
                      }`}
                    >
                      Pesan Paket
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fitur" className="relative py-32 px-6 md:px-12 border-t border-border/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-label text-secondary bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20 inline-block">
              Mengapa PlayHub?
            </span>
            <h2 className="text-display-xl text-foreground">
              Keunggulan Premium
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Layanan gaming rental terbaik dengan standar kualitas internasional
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="animate-slide-up"
                  style={{ animationDelay: `${0.1 * idx}s` }}
                >
                  <Card className="card-interactive p-8 space-y-6">
                    <div className="w-14 h-14 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-smooth">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-heading-sm text-foreground">{feature.title}</h3>
                      <p className="text-body text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 md:px-12 border-t border-border/30 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/12 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/12 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-display-xl text-foreground">
              Siap Level Up?
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Hubungi kami hari ini dan dapatkan bonus spesial untuk booking pertama. Tim support kami siap membantu 24/7.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Button className="btn-primary px-8 h-12 text-sm font-medium gap-2">
              Hubungi Kami <Phone className="w-4 h-4" />
            </Button>
            <Button className="btn-ghost px-8 h-12 text-sm font-medium">
              Chat WhatsApp
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-border/30 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-smooth">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-heading-sm text-foreground mb-1">Lokasi</p>
                <p className="text-body-sm text-muted-foreground">Jl. Gaming No. 123, Jakarta Selatan</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-smooth">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-heading-sm text-foreground mb-1">Telepon</p>
                <p className="text-body-sm text-muted-foreground">+62 812 3456 7890</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-smooth">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary p-0.5">
                  <div className="w-full h-full rounded-md bg-background flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-accent" />
                  </div>
                </div>
                <span className="font-semibold text-foreground">PlayHub</span>
              </div>
              <p className="text-body-sm text-muted-foreground leading-relaxed">Platform rental gaming terpercaya dengan standar kualitas premium dan layanan terbaik.</p>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm text-foreground">Produk</p>
              <ul className="space-y-2 text-body-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  PlayStation 5
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  PlayStation 4
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Bundle Paket
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm text-foreground">Perusahaan</p>
              <ul className="space-y-2 text-body-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Tentang Kami
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Blog
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Karir
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm text-foreground">Legal</p>
              <ul className="space-y-2 text-body-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Privacy
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Terms
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
                <li><a href="#" className="hover:text-foreground transition-smooth relative group">
                  Contact
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth"></span>
                </a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/30 pt-8 text-center text-body-sm text-muted-foreground">
            <p>© 2024 PlayHub. Semua hak cipta dilindungi. Bermain dengan aman dan bertanggung jawab.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
