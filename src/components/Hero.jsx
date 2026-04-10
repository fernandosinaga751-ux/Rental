// src/components/Hero.jsx
import { useEffect, useRef, useState } from "react";
import { useSettings } from "../hooks/useFirestore";
import { ArrowDown, Shield, Clock, MapPin } from "lucide-react";

export default function Hero() {
  const { settings } = useSettings();
  const bgRef = useRef(null);
  const [count, setCount] = useState({ cars: 0, customers: 0, years: 0 });

  useEffect(() => {
    // Parallax background
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Count up animation
    const targets = { cars: 50, customers: 5000, years: 10 };
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount({
        cars: Math.floor(targets.cars * eased),
        customers: Math.floor(targets.customers * eased),
        years: Math.floor(targets.years * eased),
      });
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
      {/* Animated background */}
      <div ref={bgRef} className="absolute inset-0 -top-20 bottom-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/80 to-dark-900 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 z-10 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,200,66,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,200,66,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Rotating ring decoration */}
      <div className="absolute right-[-200px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold-500/10 rounded-full animate-spin-slow hidden lg:block" />
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-gold-500/5 rounded-full" style={{ animation: "rotateFull 12s linear infinite reverse" }} />

      {/* Glowing orb */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px]" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="running-border inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 reveal-up">
              <span className="section-dot" />
              <span className="text-gold-500 text-xs font-mono tracking-widest uppercase">
                #1 Rental Mobil Medan
              </span>
            </div>

            {/* Main title */}
            <div className="hero-title-mask">
              <h1 className="font-display text-7xl lg:text-[10rem] leading-none tracking-wide reveal-up delay-100">
                924
              </h1>
            </div>
            <div className="hero-title-mask">
              <h2 className="font-display text-4xl lg:text-6xl leading-none tracking-widest gold-shimmer reveal-up delay-200">
                RENTAL MOBIL
              </h2>
            </div>
            <div className="hero-title-mask">
              <h3 className="font-display text-2xl lg:text-3xl leading-none tracking-[0.4em] text-white/50 reveal-up delay-300">
                MEDAN
              </h3>
            </div>

            <p className="mt-8 text-white/60 text-lg max-w-lg leading-relaxed reveal-up delay-400">
              {settings?.heroSubtitle || "Armada lengkap, harga terjangkau, layanan 24 jam di Medan. Perjalanan nyaman dimulai dari sini."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-10 reveal-up delay-500">
              <a
                href={`https://wa.me/${settings?.whatsapp || "6281234567890"}`}
                target="_blank"
                rel="noreferrer"
                className="group relative bg-gold-500 text-black px-8 py-4 font-semibold text-sm tracking-wider uppercase overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(245,200,66,0.5)]"
              >
                <span className="relative z-10">Pesan Sekarang</span>
                <div className="absolute inset-0 bg-gold-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
              <a
                href="#armada"
                className="group border border-white/20 text-white px-8 py-4 font-medium text-sm tracking-wider uppercase hover:border-gold-500/50 transition-all"
              >
                Lihat Armada
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 reveal-up delay-600">
              {[
                { value: count.cars + "+", label: "Unit Armada" },
                { value: count.customers.toLocaleString() + "+", label: "Pelanggan" },
                { value: count.years + "+", label: "Tahun Berpengalaman" },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-gold-500/50 pl-4">
                  <div className="font-display text-3xl text-gold-500">{stat.value}</div>
                  <div className="text-white/40 text-xs mt-1 font-mono tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Feature cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4 reveal-scale delay-400">
            {[
              { icon: Shield, title: "Terpercaya", desc: "Armada terawat & bergaransi" },
              { icon: Clock, title: "24/7 Layanan", desc: "Siap melayani kapan saja" },
              { icon: MapPin, title: "Medan & Sekitar", desc: "Jangkauan luas Sumatera Utara" },
              { icon: null, title: "Harga Transparan", desc: "Tanpa biaya tersembunyi" },
            ].map((item, i) => (
              <div
                key={item.title}
                className="glass border border-white/5 p-6 hover:border-gold-500/30 transition-all duration-500 group running-border"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {item.icon && (
                  <item.icon
                    size={28}
                    className="text-gold-500 mb-4 group-hover:scale-110 transition-transform"
                  />
                )}
                {!item.icon && (
                  <div className="w-7 h-7 bg-gold-500/20 border border-gold-500/50 rounded-sm mb-4 flex items-center justify-center">
                    <span className="text-gold-500 text-xs font-mono">Rp</span>
                  </div>
                )}
                <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 z-20">
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent z-10" />
    </section>
  );
}
