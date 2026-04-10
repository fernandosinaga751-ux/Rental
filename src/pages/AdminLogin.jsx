// src/pages/AdminLogin.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function AdminLogin() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [user, navigate]);

  const getErrorMessage = (code) => {
    switch (code) {
      case "auth/user-not-found": return "Email tidak terdaftar.";
      case "auth/wrong-password": return "Password salah.";
      case "auth/invalid-email": return "Format email tidak valid.";
      case "auth/too-many-requests": return "Terlalu banyak percobaan. Coba lagi nanti.";
      case "auth/invalid-credential": return "Email atau password salah.";
      case "auth/network-request-failed": return "Gagal koneksi internet. Periksa jaringan Anda.";
      default: return "Login gagal. Pastikan email & password benar.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(245,200,66,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,200,66,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gold-500 flex items-center justify-center font-display text-black text-2xl">924</div>
          </div>
          <h1 className="font-display text-4xl tracking-widest text-white">ADMIN PANEL</h1>
          <p className="text-white/30 text-sm font-mono mt-2 tracking-wider">924 RENTAL MOBIL MEDAN</p>
        </div>

        <div className="glass border border-white/10 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">EMAIL</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="admin@924sewamobil.com"
                  className="w-full bg-white/5 border border-white/10 text-white pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors placeholder-white/20"
                />
              </div>
            </div>

            <div>
              <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">PASSWORD</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 text-white pl-11 pr-11 py-3 text-sm focus:outline-none focus:border-gold-500/50 transition-colors placeholder-white/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm rounded">
                <AlertCircle size={14} className="flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 text-black py-4 font-semibold text-sm tracking-wider uppercase hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Memverifikasi...
                </span>
              ) : "MASUK"}
            </button>
          </form>

          <div className="mt-6 p-4 bg-gold-500/5 border border-gold-500/20 rounded">
            <p className="text-white/30 text-xs font-mono leading-relaxed">
              ⚠️ Belum punya akun? Buat di Firebase Console:<br/>
              Authentication → Users → Add User
            </p>
          </div>
        </div>

        <p className="text-center text-white/20 text-xs mt-6 font-mono">
          <a href="/" className="hover:text-gold-500 transition-colors">← Kembali ke Website</a>
        </p>
      </div>
    </div>
  );
}
