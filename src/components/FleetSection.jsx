// src/components/FleetSection.jsx
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCars, useSettings } from "../hooks/useFirestore";
import { MessageCircle, Check, ArrowRight } from "lucide-react";

function CarCard({ car, phone, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  const waMessage = encodeURIComponent(
    `Halo 924 Rental Mobil Medan, saya ingin menyewa ${car.name}. Bisa info lebih lanjut?`
  );

  const displayPrice = car.priceWithoutDriver || car.price || 0;

  return (
    <div
      ref={cardRef}
      className="card-lift glass border border-white/5 overflow-hidden group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s`,
      }}
    >
      {/* Image — clickable to detail page */}
      <div
        className="relative h-52 overflow-hidden img-hover-overlay cursor-pointer"
        onClick={() => navigate(`/mobil/${car.id}`)}
        title={`Lihat detail ${car.name}`}
      >
        <img
          src={car.image || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80"}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80"; }}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
          <span className="flex items-center gap-2 text-white text-sm font-medium bg-gold-500/80 px-4 py-2">
            <ArrowRight size={14} /> Lihat Detail
          </span>
        </div>
        {/* Type badge */}
        <div className="absolute top-4 left-4 z-20 bg-dark-900/80 backdrop-blur border border-gold-500/30 text-gold-500 text-[10px] font-mono tracking-widest px-3 py-1 uppercase">
          {car.type}
        </div>
        {/* Available badge */}
        <div className={`absolute top-4 right-4 z-20 px-3 py-1 text-[10px] font-mono tracking-wider ${car.available ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
          {car.available ? "TERSEDIA" : "TIDAK TERSEDIA"}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent z-20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="font-display text-2xl tracking-wider text-white group-hover:text-gold-400 transition-colors cursor-pointer"
          onClick={() => navigate(`/mobil/${car.id}`)}
        >
          {car.name}
        </h3>

        {car.features && car.features.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {car.features.map((f) => (
              <span key={f} className="flex items-center gap-1 text-xs text-white/50 bg-white/5 px-2 py-1 rounded-sm">
                <Check size={10} className="text-gold-500" />
                {f}
              </span>
            ))}
          </div>
        )}

        <div className="my-4 h-px bg-white/5" />

        <div className="flex items-end justify-between">
          <div>
            <div className="text-white/40 text-xs font-mono tracking-wider mb-1">MULAI DARI</div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl text-gold-500">
                Rp {displayPrice.toLocaleString("id-ID")}
              </span>
              <span className="text-white/40 text-xs">{car.priceUnit || "/hari"}</span>
            </div>
          </div>
          <a
            href={`https://wa.me/${phone || "6281234567890"}?text=${waMessage}`}
            target="_blank"
            rel="noreferrer"
            className="group/btn bg-gold-500 text-black px-5 py-2.5 text-sm font-semibold flex items-center gap-2 hover:bg-gold-400 transition-colors"
          >
            <MessageCircle size={14} />
            Booking
          </a>
        </div>
      </div>
    </div>
  );
}

export default function FleetSection() {
  const { cars, loading } = useCars();
  const { settings } = useSettings();
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTitleVisible(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="armada" className="py-32 bg-dark-900 relative">
      <div className="stripe-divider h-px absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="flex flex-col items-start mb-16">
          <div
            className="flex items-center gap-3 mb-4"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "translateX(0)" : "translateX(-30px)", transition: "all 0.8s ease" }}
          >
            <span className="section-dot" />
            <span className="text-gold-500 text-xs font-mono tracking-[0.3em] uppercase">Armada Kami</span>
          </div>
          <h2
            className="font-display text-6xl lg:text-8xl tracking-wide text-white"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "translateY(0)" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s" }}
          >
            FLEET
          </h2>
          <h3
            className="font-display text-4xl lg:text-6xl gold-shimmer tracking-widest"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "translateY(0)" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s" }}
          >
            PILIHAN TERBAIK
          </h3>
          <p
            className="mt-4 text-white/40 max-w-lg"
            style={{ opacity: titleVisible ? 1 : 0, transition: "all 0.8s ease 0.3s" }}
          >
            Semua unit terawat, full AC, dan siap antar-jemput di area Medan & sekitarnya. Klik gambar untuk melihat detail & harga lengkap.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-white/5 rounded-sm animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cars.map((car, i) => (
              <CarCard key={car.id} car={car} phone={settings?.whatsapp || settings?.phone} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
