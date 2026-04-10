// src/pages/CarDetailPage.jsx
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useSettings } from "../hooks/useFirestore";
import {
  ArrowLeft, MessageCircle, User, Key, Check,
  Phone, Star, Shield, Clock
} from "lucide-react";

function useCarById(id) {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getDoc(doc(db, "cars", id)).then((snap) => {
      setCar(snap.exists() ? { id: snap.id, ...snap.data() } : null);
      setLoading(false);
    });
  }, [id]);

  return { car, loading };
}

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { car, loading } = useCarById(id);
  const { settings } = useSettings();
  const videoRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [car]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-white/30 font-mono text-sm animate-pulse">Memuat...</div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-4">
        <div className="text-white/40 font-mono">Mobil tidak ditemukan.</div>
        <button onClick={() => navigate("/")} className="text-gold-500 text-sm hover:text-gold-400 flex items-center gap-2">
          <ArrowLeft size={14} /> Kembali ke Beranda
        </button>
      </div>
    );
  }

  const phone = settings?.whatsapp || settings?.phone || "6281234567890";
  const priceWithDriver = car.priceWithDriver || 0;
  const priceWithoutDriver = car.priceWithoutDriver || car.price || 0;

  const waMsg = (type) => encodeURIComponent(
    `Halo 924 Rental Mobil Medan, saya ingin menyewa ${car.name} (${type}). Mohon informasi lebih lanjut.`
  );

  return (
    <div className="min-h-screen bg-dark-900">
      {/* ── HEADER VIDEO / IMAGE ── */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden bg-dark-800">
        {car.videoUrl ? (
          <video
            ref={videoRef}
            src={car.videoUrl}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={car.image || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=80"}
            alt={car.name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=80"; }}
          />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/60 to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-6 z-20">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-dark-900/70 backdrop-blur border border-white/10 text-white/70 hover:text-white px-4 py-2.5 text-sm transition-colors"
          >
            <ArrowLeft size={14} />
            Kembali
          </button>
        </div>

        {/* Logo top right */}
        <div className="absolute top-6 right-6 z-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gold-500 flex items-center justify-center font-display text-black font-bold text-base">924</div>
            <span className="text-white/60 text-xs font-mono tracking-widest hidden sm:block">RENTAL MOBIL</span>
          </Link>
        </div>

        {/* Car name overlay */}
        <div className="absolute bottom-8 left-6 right-6 z-20">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-gold-500 text-[10px] font-mono tracking-[0.3em] uppercase bg-dark-900/60 px-2 py-1">{car.type}</span>
            <span className={`text-[10px] font-mono tracking-wider px-2 py-1 ${car.available ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
              {car.available ? "TERSEDIA" : "TIDAK TERSEDIA"}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wider text-white">
            {car.name}
          </h1>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">

            {/* Features */}
            {car.features && car.features.length > 0 && (
              <div>
                <h2 className="font-display text-2xl tracking-wider text-white mb-5">FITUR & FASILITAS</h2>
                <div className="flex flex-wrap gap-3">
                  {car.features.map((f) => (
                    <span key={f} className="flex items-center gap-2 text-sm text-white/70 bg-white/5 border border-white/10 px-4 py-2">
                      <Check size={12} className="text-gold-500" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {car.description && (
              <div>
                <h2 className="font-display text-2xl tracking-wider text-white mb-5">DESKRIPSI</h2>
                <p className="text-white/50 leading-relaxed">{car.description}</p>
              </div>
            )}

            {/* Why choose us */}
            <div>
              <h2 className="font-display text-2xl tracking-wider text-white mb-5">KENAPA PILIH KAMI?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Shield, title: "Asuransi Lengkap", desc: "Semua unit dilindungi asuransi selama perjalanan." },
                  { icon: Clock, title: "Layanan 24 Jam", desc: "Kami siap melayani kapan pun Anda butuhkan." },
                  { icon: Star, title: "Unit Terawat", desc: "Servis rutin & kebersihan terjaga setiap saat." },
                  { icon: Phone, title: "Respon Cepat", desc: "Konfirmasi booking dalam hitungan menit via WhatsApp." },
                ].map((item) => (
                  <div key={item.title} className="glass border border-white/5 p-5 flex gap-4">
                    <div className="w-9 h-9 bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-gold-500" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold">{item.title}</div>
                      <div className="text-white/30 text-xs mt-1">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Price card */}
          <div className="space-y-4">
            <div className="glass border border-gold-500/20 overflow-hidden sticky top-8">
              <div className="p-5 border-b border-white/5 bg-gold-500/5">
                <div className="text-gold-500 text-xs font-mono tracking-widest mb-1">TARIF SEWA</div>
                <div className="font-display text-2xl text-white">{car.name}</div>
              </div>

              <div className="divide-y divide-white/5">
                {/* Dengan Supir */}
                {priceWithDriver > 0 && (
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                        <User size={14} className="text-gold-500" />
                      </div>
                      <div>
                        <div className="text-white text-sm font-semibold">Dengan Supir</div>
                        <div className="text-white/30 text-xs">Driver berpengalaman</div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="font-display text-4xl text-gold-500">
                        Rp {priceWithDriver.toLocaleString("id-ID")}
                      </span>
                      <span className="text-white/30 text-sm">{car.priceUnit || "/hari"}</span>
                    </div>
                    {car.available && (
                      <a
                        href={`https://wa.me/${phone}?text=${waMsg("Dengan Supir")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-gold-500 text-black py-3 text-sm font-bold hover:bg-gold-400 transition-colors"
                      >
                        <MessageCircle size={15} />
                        Pesan Dengan Supir
                      </a>
                    )}
                  </div>
                )}

                {/* Lepas Kunci */}
                {priceWithoutDriver > 0 && (
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center">
                        <Key size={14} className="text-white/60" />
                      </div>
                      <div>
                        <div className="text-white text-sm font-semibold">Lepas Kunci</div>
                        <div className="text-white/30 text-xs">Tanpa driver</div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="font-display text-4xl text-white">
                        Rp {priceWithoutDriver.toLocaleString("id-ID")}
                      </span>
                      <span className="text-white/30 text-sm">{car.priceUnit || "/hari"}</span>
                    </div>
                    {car.available && (
                      <a
                        href={`https://wa.me/${phone}?text=${waMsg("Lepas Kunci")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white py-3 text-sm font-bold hover:bg-white/20 transition-colors"
                      >
                        <MessageCircle size={15} />
                        Pesan Lepas Kunci
                      </a>
                    )}
                  </div>
                )}

                {!car.available && (
                  <div className="p-5 text-center">
                    <span className="text-red-400 text-sm font-mono">Unit sedang tidak tersedia</span>
                  </div>
                )}
              </div>

              <div className="p-4 bg-white/2 border-t border-white/5">
                <div className="flex items-center gap-2 text-white/30 text-xs">
                  <Shield size={11} className="text-gold-500" />
                  Harga sudah termasuk asuransi & antar-jemput area Medan
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
