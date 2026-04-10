// src/pages/admin/ManagePhone.jsx
import { useState, useEffect } from "react";
import { useSettings, updateSettings } from "../../hooks/useFirestore";
import { Save, Phone, MapPin, Instagram, Mail, Globe } from "lucide-react";
import toast from "react-hot-toast";

export default function ManagePhone() {
  const { settings, loading } = useSettings();
  const [form, setForm] = useState({ phone: "", whatsapp: "", address: "", instagram: "", email: "", heroTitle: "", heroSubtitle: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) setForm({ ...form, ...settings });
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(form);
      toast.success("Pengaturan berhasil disimpan!");
    } catch { toast.error("Gagal menyimpan."); }
    finally { setSaving(false); }
  };

  const fields = [
    { key: "phone", label: "Nomor Telepon", icon: Phone, placeholder: "6281234567890", hint: "Format: 628xxx (tanpa + atau spasi)" },
    { key: "whatsapp", label: "Nomor WhatsApp", icon: Phone, placeholder: "6281234567890", hint: "Untuk tombol WhatsApp (sama jika satu nomor)" },
    { key: "address", label: "Alamat", icon: MapPin, placeholder: "Jl. Contoh No. 924, Medan", hint: "Alamat lengkap bisnis" },
    { key: "instagram", label: "Instagram", icon: Instagram, placeholder: "@924sewamobil", hint: "Dengan atau tanpa @" },
    { key: "email", label: "Email", icon: Mail, placeholder: "info@924sewamobil.com", hint: "Email bisnis" },
    { key: "heroTitle", label: "Judul Hero", icon: Globe, placeholder: "Perjalanan Terbaik Dimulai Dari Sini", hint: "Teks utama di halaman depan" },
    { key: "heroSubtitle", label: "Subjudul Hero", icon: Globe, placeholder: "Armada lengkap, harga terjangkau...", hint: "Deskripsi singkat di halaman depan" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl tracking-wider text-white">INFORMASI KONTAK</h2>
        <p className="text-white/30 text-sm mt-1">Kelola nomor HP, alamat, dan info kontak lainnya</p>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(5)].map((_,i) => <div key={i} className="h-16 bg-white/5 animate-pulse" />)}</div>
      ) : (
        <form onSubmit={handleSave} className="space-y-5">
          {fields.map(({ key, label, icon: Icon, placeholder, hint }) => (
            <div key={key} className="glass border border-white/5 p-5">
              <label className="flex items-center gap-2 text-white/40 text-xs font-mono tracking-widest mb-3">
                <Icon size={12} className="text-gold-500" />
                {label.toUpperCase()}
              </label>
              <input
                value={form[key] || ""}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 transition-colors placeholder-white/20"
              />
              {hint && <p className="text-white/20 text-xs mt-2">{hint}</p>}
            </div>
          ))}

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-gold-500 text-black px-8 py-3 font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? "Menyimpan..." : "Simpan Semua Perubahan"}
          </button>
        </form>
      )}
    </div>
  );
}
