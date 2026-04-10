// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useSettings } from "../hooks/useFirestore";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { settings } = useSettings();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const links = [
    { href: "/#armada", label: "Armada" },
    { href: "/#harga", label: "Harga" },
    { href: "/#artikel", label: "Artikel" },
    { href: "/#kontak", label: "Kontak" },
  ];

  const handleNavClick = (href) => {
    setOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (location.pathname === "/") {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-white/5 py-3" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gold-500 rounded-sm flex items-center justify-center font-display text-black text-xl font-bold group-hover:scale-105 transition-transform">
              924
            </div>
            <div className="absolute inset-0 bg-gold-400 rounded-sm blur-md opacity-0 group-hover:opacity-60 transition-opacity" />
          </div>
          <div>
            <div className="font-display text-xl tracking-widest text-white leading-none">RENTAL MOBIL</div>
            <div className="text-gold-500 text-[10px] font-mono tracking-[0.2em]">MEDAN</div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNavClick(l.href)}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors relative group bg-transparent border-0 cursor-pointer"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          {settings?.phone && (
            <a
              href={`https://wa.me/${settings.whatsapp || settings.phone}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-gold-500 text-black px-5 py-2.5 rounded-sm text-sm font-semibold hover:bg-gold-400 transition-colors btn-magnetic"
            >
              <Phone size={14} />
              Booking Sekarang
            </a>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNavClick(l.href)}
              className="text-white/70 hover:text-white font-medium py-2 border-b border-white/5 transition-colors text-left bg-transparent border-x-0 border-t-0 cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          {settings?.phone && (
            <a
              href={`https://wa.me/${settings.whatsapp || settings.phone}`}
              target="_blank"
              rel="noreferrer"
              className="bg-gold-500 text-black px-5 py-3 rounded-sm text-sm font-semibold text-center mt-2"
            >
              Booking Sekarang
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
