// src/components/PriceSection.jsx
import { useRef, useEffect, useState } from "react";
import { useCars, useSettings } from "../hooks/useFirestore";
import { MessageCircle, User, Key, Check } from "lucide-react";

function PriceCard({ car, phone, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const waMsg = (type) => encodeURIComponent(
    `Halo 924 Rental Mobil Medan, saya ingin menyewa ${car.name} (${type}). Bisa info lebih lanjut?`
  );

  const priceWithDriver = car.priceWithDriver || 0;
  const priceWithoutDriver = car.priceWithoutDriver || car.price || 0;
  const hasDriver = priceWithDriver > 0;
  const hasLepasKunci = priceWithoutDriver > 0;

  if (!hasDriver && !hasLepasKunci) return null;

  return (
    <div
      ref={ref}
      className="glass border border-white/5 hover:border-gold-500/20 transition-all duration-500 overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 p-5 border-b border-white/5">
        {car.image && (
          <img
            src={car.image}
            alt={car.name}
            className="w-16 h-12 object-cover flex-shrink-0"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        )}
        <div>
          <h3 className="font-display text-lg tracking-wider text-white">{car.name}</h3>
          <span className="text-gold-500 text-[10px] font-mono tracking-widest">{car.type}</span>
        </div>
        <div className={`ml-auto px-2 py-1 text-[10px] font-mono tracking-wider ${
          car.available
            ? "bg-green-500/20 text-green-400 border border-green-500/30"
            : "bg-red-500/20 text-red-400 border border-red-500/30"
        }`}>
          {car.available ? "TERSEDIA" : "TIDAK TERSEDIA"}
        </div>
      </div>

      {/* Price rows */}
      <div className="divide-y divide-white/5">
        {/* Dengan Supir */}
        {hasDriver && (
          <div className="flex items-center justify-between p-5 hover:bg-white/2 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                <User size={14} className="text-gold-500" />
              </div>
              <div>
                <div className="text-white text-sm font-medium">Dengan Supir</div>
                <div className="text-white/30 text-xs">Termasuk driver berpengalaman</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-display text-xl text-gold-500">
                  Rp {priceWithDriver.toLocaleString("id-ID")}
                </div>
                <div className="text-white/30 text-xs">{car.priceUnit || "/hari"}</div>
              </div>
              {car.available && (
                <a
                  href={`https://wa.me/${phone || "6281234567890"}?text=${waMsg("Dengan Supir")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 bg-gold-500 text-black px-3 py-1.5 text-xs font-semibold hover:bg-gold-400 transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={12} />
                  Pesan
                </a>
              )}
            </div>
          </div>
        )}

        {/* Lepas Kunci */}
        {hasLepasKunci && (
          <div className="flex items-center justify-between p-5 hover:bg-white/2 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <Key size={14} className="text-white/60" />
              </div>
              <div>
                <div className="text-white text-sm font-medium">Lepas Kunci</div>
                <div className="text-white/30 text-xs">Tanpa driver, bebas kemana saja</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-display text-xl text-white">
                  Rp {priceWithoutDriver.toLocaleString("id-ID")}
                </div>
                <div className="text-white/30 text-xs">{car.priceUnit || "/hari"}</div>
              </div>
              {car.available && (
                <a
                  href={`https://wa.me/${phone || "6281234567890"}?text=${waMsg("Lepas Kunci")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 bg-white/10 border border-white/20 text-white px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={12} />
                  Pesan
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PriceSection() {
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

  const availableCars = cars.filter(c => c.priceWithDriver > 0 || c.priceWithoutDriver > 0 || c.price > 0);
  if (!loading && availableCars.length === 0) return null;

  return (
    <section id="harga" className="py-32 bg-dark-800 relative">
      <div className="stripe-divider h-px absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="flex flex-col items-start mb-16">
          <div
            className="flex items-center gap-3 mb-4"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateX(-30px)", transition: "all 0.8s ease" }}
          >
            <span className="section-dot" />
            <span className="text-gold-500 text-xs font-mono tracking-[0.3em] uppercase">Tarif Sewa</span>
          </div>
          <h2
            className="font-display text-6xl lg:text-8xl tracking-wide text-white"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s" }}
          >
            HARGA
          </h2>
          <h3
            className="font-display text-4xl lg:text-6xl gold-shimmer tracking-widest"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s" }}
          >
            TRANSPARAN & TERJANGKAU
          </h3>
          <p
            className="mt-4 text-white/40 max-w-lg"
            style={{ opacity: titleVisible ? 1 : 0, transition: "all 0.8s ease 0.3s" }}
          >
            Pilih paket sewa sesuai kebutuhan — dengan supir atau lepas kunci. Semua harga sudah termasuk asuransi.
          </p>
        </div>

        {/* Info badges */}
        <div className="flex flex-wrap gap-3 mb-10">
          {["Harga Transparan", "Tanpa Biaya Tersembunyi", "Asuransi Termasuk", "Antar-Jemput Gratis"].map((t) => (
            <span key={t} className="flex items-center gap-1.5 text-xs text-white/50 bg-white/5 border border-white/10 px-3 py-1.5">
              <Check size={10} className="text-gold-500" />
              {t}
            </span>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {availableCars.map((car, i) => (
              <PriceCard key={car.id} car={car} phone={settings?.whatsapp || settings?.phone} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
