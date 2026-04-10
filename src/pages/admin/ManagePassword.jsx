// src/pages/admin/ManagePassword.jsx
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Lock, Eye, EyeOff, Shield, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function ManagePassword() {
  const { changePassword, user } = useAuth();
  const [form, setForm] = useState({ newPass: "", confirm: "" });
  const [show, setShow] = useState({ newPass: false, confirm: false });
  const [loading, setLoading] = useState(false);

  const toggle = (field) => setShow(prev => ({ ...prev, [field]: !prev[field] }));

  const checks = [
    { label: "Minimal 8 karakter", ok: form.newPass.length >= 8 },
    { label: "Mengandung huruf kapital", ok: /[A-Z]/.test(form.newPass) },
    { label: "Mengandung angka", ok: /[0-9]/.test(form.newPass) },
    { label: "Password baru cocok", ok: form.newPass && form.newPass === form.confirm },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPass !== form.confirm) { toast.error("Password baru tidak cocok!"); return; }
    if (form.newPass.length < 8) { toast.error("Password minimal 8 karakter!"); return; }
    setLoading(true);
    try {
      await changePassword(form.newPass);
      toast.success("Password berhasil diubah!");
      setForm({ newPass: "", confirm: "" });
    } catch (err) {
      if (err.code === "auth/requires-recent-login") {
        toast.error("Sesi login terlalu lama. Silakan logout dan login ulang terlebih dahulu.");
      } else {
        toast.error("Gagal mengubah password.");
      }
    } finally { setLoading(false); }
  };

  const fields = [
    { key: "newPass", label: "Password Baru", placeholder: "Masukkan password baru" },
    { key: "confirm", label: "Konfirmasi Password Baru", placeholder: "Ulangi password baru" },
  ];

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h2 className="font-display text-3xl tracking-wider text-white">GANTI PASSWORD</h2>
        <p className="text-white/30 text-sm mt-1">Keamanan akun admin Anda</p>
      </div>

      {/* Account info */}
      <div className="glass border border-gold-500/20 p-5 flex items-center gap-4">
        <div className="w-12 h-12 bg-gold-500/10 border border-gold-500/30 rounded-full flex items-center justify-center">
          <Shield size={20} className="text-gold-500" />
        </div>
        <div>
          <div className="text-white font-medium">{user?.email}</div>
          <div className="text-white/30 text-xs font-mono tracking-wider">AKUN ADMIN</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map(({ key, label, placeholder }) => (
          <div key={key} className="glass border border-white/5 p-5">
            <label className="flex items-center gap-2 text-white/40 text-xs font-mono tracking-widest mb-3">
              <Lock size={12} className="text-gold-500" />
              {label.toUpperCase()}
            </label>
            <div className="relative">
              <input
                type={show[key] ? "text" : "password"}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                required
                className="w-full bg-white/5 border border-white/10 text-white px-4 pr-11 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 placeholder-white/20"
              />
              <button type="button" onClick={() => toggle(key)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                {show[key] ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
        ))}

        {/* Strength checks */}
        {form.newPass && (
          <div className="glass border border-white/5 p-4">
            <div className="text-white/30 text-xs font-mono tracking-widest mb-3">KEKUATAN PASSWORD</div>
            <div className="space-y-2">
              {checks.map(c => (
                <div key={c.label} className={`flex items-center gap-2 text-xs transition-colors ${c.ok ? "text-green-400" : "text-white/30"}`}>
                  <Check size={12} className={c.ok ? "text-green-400" : "text-white/20"} />
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        )}

        <button type="submit" disabled={loading || !checks.every(c => c.ok)}
          className="flex items-center gap-2 bg-gold-500 text-black px-8 py-3 font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          <Lock size={16} />
          {loading ? "Menyimpan..." : "Ubah Password"}
        </button>
      </form>
    </div>
  );
}
