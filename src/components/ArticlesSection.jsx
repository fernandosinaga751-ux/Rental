// src/components/ArticlesSection.jsx
import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useArticles } from "../hooks/useFirestore";
import { Calendar, ArrowRight } from "lucide-react";

function ArticleCard({ article, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const date = article.createdAt?.toDate?.() || new Date((article.createdAt?.seconds || 0) * 1000);
  const formatted = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(date);

  const handleClick = () => navigate(`/artikel/${article.id}`);

  return (
    <article
      ref={ref}
      onClick={handleClick}
      className="group glass border border-white/5 overflow-hidden hover:border-gold-500/30 transition-all duration-500 cursor-pointer"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${index * 0.15}s`,
      }}
    >
      {/* Image */}
      {article.image ? (
        <div className="h-48 overflow-hidden img-hover-overlay">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center">
          <span className="font-display text-6xl text-white/10">924</span>
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center gap-2 text-white/30 text-xs font-mono mb-3">
          <Calendar size={12} />
          {formatted}
        </div>

        <h3 className="font-semibold text-white text-lg leading-snug mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">
          {article.title}
        </h3>

        <p className="text-white/40 text-sm leading-relaxed line-clamp-3">
          {article.excerpt || article.content?.substring(0, 120) + "..."}
        </p>

        <div className="mt-4 h-px bg-gradient-to-r from-gold-500/0 via-gold-500/50 to-gold-500/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

        <div className="mt-4 flex items-center gap-2 text-gold-500 text-sm font-medium group-hover:gap-3 transition-all">
          Baca Selengkapnya <ArrowRight size={14} />
        </div>
      </div>
    </article>
  );
}

export default function ArticlesSection() {
  const { articles, loading } = useArticles(6);
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTitleVisible(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  const publishedArticles = articles.filter((a) => a.published !== false);
  if (!loading && publishedArticles.length === 0) return null;

  return (
    <section id="artikel" className="py-32 bg-dark-900 relative">
      <div className="stripe-divider h-px absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="flex flex-col items-start mb-16">
          <div
            className="flex items-center gap-3 mb-4"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateX(-30px)", transition: "all 0.8s ease" }}
          >
            <span className="section-dot" />
            <span className="text-gold-500 text-xs font-mono tracking-[0.3em] uppercase">Blog & Artikel</span>
          </div>
          <h2
            className="font-display text-6xl lg:text-8xl tracking-wide text-white"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s" }}
          >
            ARTIKEL
          </h2>
          <h3
            className="font-display text-4xl lg:text-6xl gold-shimmer tracking-widest"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "none" : "translateY(40px)", transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s" }}
          >
            & TIPS PERJALANAN
          </h3>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-72 bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedArticles.slice(0, 6).map((article, i) => (
              <ArticleCard key={article.id} article={article} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
