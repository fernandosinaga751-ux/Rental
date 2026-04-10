// src/components/ContactSection.jsx
import { useRef, useEffect, useState } from "react";
import { useSettings } from "../hooks/useFirestore";
import { Phone, MapPin, Instagram, Mail, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const { settings } = useSettings();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section id="kontak" className="py-32 bg-dark-900 relative" ref={ref}>
        <div className="stripe-divider h-px absolute top-0 left-0 right-0" />

        {/* Big background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="font-display text-[20vw] text-white/[0.02] whitespace-nowrap">HUBUNGI KAMI</span>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <div
              className="flex items-center gap-3 mb-4"
              style={{ opacity: visible ? 1 : 0, transition: "all 0.8s ease" }}
            >
              <span className="section-dot" />
              <span className="text-gold-500 text-xs font-mono tracking-[0.3em] uppercase">Hubungi Kami</span>
            </div>
            <h2
              className="font-display text-6xl lg:text-8xl tracking-wide text-white"
              style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s" }}
            >
              KONTAK
            </h2>
            <p className="mt-4 text-white/40 max-w-md">
              Siap melayani Anda 24 jam. Hubungi kami via WhatsApp untuk pemesanan cepat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Phone,
                  label: "Telepon / WhatsApp",
                  value: settings?.phone ? `+${settings.phone}` : "+62 812-3456-7890",
                  href: `https://wa.me/${settings?.whatsapp || settings?.phone}`,
                },
                {
                  icon: MapPin,
                  label: "Alamat",
                  value: settings?.address || "Jl. Contoh No. 924, Medan",
                  href: "#",
                },
                {
                  icon: Instagram,
                  label: "Instagram",
                  value: settings?.instagram || "@924sewamobil",
                  href: `https://instagram.com/${(settings?.instagram || "@924sewamobil").replace("@", "")}`,
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: settings?.email || "info@924sewamobil.com",
                  href: `mailto:${settings?.email || "info@924sewamobil.com"}`,
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass border border-white/5 p-6 hover:border-gold-500/30 transition-all group card-lift"
                  style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)", transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1 + 0.3}s` }}
                >
                  <item.icon size={22} className="text-gold-500 mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-white/30 text-xs font-mono tracking-wider mb-1">{item.label}</div>
                  <div className="text-white text-sm font-medium">{item.value}</div>
                </a>
              ))}
            </div>

            {/* Big CTA */}
            <div
              className="running-border p-10 text-center"
              style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateX(60px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s" }}
            >
              <div className="font-display text-5xl text-white mb-2">BOOK VIA</div>
              <div className="font-display text-5xl gold-shimmer glow-gold mb-6">WHATSAPP</div>
              <p className="text-white/40 text-sm mb-8">
                Chat langsung dengan kami. Respon cepat, harga terbaik, no hidden fee.
              </p>
              <a
                href={`https://wa.me/${settings?.whatsapp || settings?.phone || "6281234567890"}?text=${encodeURIComponent("Halo 924 Rental Mobil Medan, saya ingin informasi rental mobil.")}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 font-semibold text-lg hover:bg-[#20BC5A] transition-colors wa-button"
              >
                <MessageCircle size={24} />
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold-500 flex items-center justify-center font-display text-black text-sm">924</div>
            <span className="text-white/40 text-sm font-mono">RENTAL MOBIL MEDAN</span>
          </div>
          <div className="text-white/20 text-xs font-mono">
            © {new Date().getFullYear()} 924 Rental Mobil Medan. All rights reserved.
          </div>
          <div className="text-white/20 text-xs">
            <a href="/admin" className="hover:text-gold-500 transition-colors">Admin Panel</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a
        href={`https://wa.me/${settings?.whatsapp || settings?.phone || "6281234567890"}?text=${encodeURIComponent("Halo, saya ingin sewa mobil.")}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-green-900/50 wa-button animate-pulse-gold"
        style={{ animation: "pulseGold 3s ease-in-out infinite" }}
      >
        <MessageCircle size={28} className="text-white" />
      </a>
    </>
  );
}
