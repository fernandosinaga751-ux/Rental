// src/pages/ArticleDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getArticle } from "../hooks/useFirestore";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    getArticle(id).then((a) => {
      setArticle(a);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-white/30 font-mono text-sm animate-pulse">Memuat artikel...</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-4">
        <div className="text-white/40 font-mono">Artikel tidak ditemukan.</div>
        <button onClick={() => navigate("/")} className="text-gold-500 text-sm hover:text-gold-400 flex items-center gap-2">
          <ArrowLeft size={14} /> Kembali ke Beranda
        </button>
      </div>
    );
  }

  const date = article.createdAt?.toDate?.() || new Date((article.createdAt?.seconds || 0) * 1000);
  const formatted = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(date);
  const wordCount = article.content?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Navbar strip */}
      <div className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 py-4 px-6 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali
        </button>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gold-500 flex items-center justify-center font-display text-black font-bold text-sm">924</div>
          <span className="text-white/50 text-xs font-mono tracking-widest hidden sm:block">RENTAL MOBIL MEDAN</span>
        </Link>
      </div>

      {/* Hero image */}
      {article.image && (
        <div className="relative w-full h-64 md:h-96 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-dark-900/60" />
        </div>
      )}

      {/* Content */}
      <div className={`max-w-3xl mx-auto px-6 ${article.image ? "pt-0 -mt-20 relative z-10" : "pt-28"} pb-20`}>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
            <Calendar size={11} />
            {formatted}
          </span>
          <span className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
            <Clock size={11} />
            {readTime} menit baca
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl md:text-5xl tracking-wide text-white leading-tight mb-6">
          {article.title}
        </h1>

        {/* Excerpt / lead */}
        {article.excerpt && (
          <p className="text-lg text-white/60 leading-relaxed mb-8 border-l-2 border-gold-500 pl-5">
            {article.excerpt}
          </p>
        )}

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-gold-500/50 via-gold-500/20 to-transparent mb-10" />

        {/* Body */}
        <div className="prose prose-invert max-w-none">
          {article.content?.split("\n\n").map((para, i) => (
            para.trim() ? (
              <p key={i} className="text-white/60 leading-relaxed mb-5 text-base">
                {para}
              </p>
            ) : null
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 glass border border-gold-500/20 p-8 text-center">
          <div className="text-gold-500 text-xs font-mono tracking-widest mb-3">924 RENTAL MOBIL MEDAN</div>
          <h3 className="font-display text-2xl text-white mb-3">Siap Perjalanan Anda?</h3>
          <p className="text-white/40 text-sm mb-6">Hubungi kami sekarang untuk reservasi armada terbaik di Medan.</p>
          <a
            href={`https://wa.me/${(null) || "6281234567890"}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gold-500 text-black px-8 py-3 font-semibold hover:bg-gold-400 transition-colors"
          >
            Booking Sekarang
          </a>
        </div>
      </div>
    </div>
  );
}
