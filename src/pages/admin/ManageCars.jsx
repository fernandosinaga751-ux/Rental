// src/pages/admin/ManageCars.jsx
import { useState } from "react";
import { useCars, addCar, updateCar, deleteCar } from "../../hooks/useFirestore";
import { Plus, Pencil, Trash2, X, Check, Upload, Image, Video } from "lucide-react";
import toast from "react-hot-toast";

const EMPTY_CAR = {
  name: "", type: "MPV", priceUnit: "/hari", available: true, order: 99,
  priceWithDriver: 0, priceWithoutDriver: 0, features: "", description: "", videoUrl: "",
};

function CarForm({ initial = EMPTY_CAR, onSave, onCancel, loading }) {
  const [form, setForm] = useState({
    ...initial,
    features: Array.isArray(initial.features)
      ? initial.features.join(", ")
      : initial.features || "",
    priceWithDriver: initial.priceWithDriver || 0,
    priceWithoutDriver: initial.priceWithoutDriver || initial.price || 0,
    videoUrl: initial.videoUrl || "",
    description: initial.description || "",
  });
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState(initial.image || "");

  const onImg = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setImgFile(f);
    setImgPreview(URL.createObjectURL(f));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      priceWithDriver: Number(form.priceWithDriver),
      priceWithoutDriver: Number(form.priceWithoutDriver),
      price: Number(form.priceWithoutDriver), // keep legacy field
      order: Number(form.order),
      features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
    };
    onSave(data, imgFile);
  };

  const F = ({ label, field, type = "text", placeholder = "", required = false, children }) => (
    <div>
      <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">{label}{required ? "*" : ""}</label>
      {children || (
        <input
          required={required}
          type={type}
          value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 placeholder-white/20"
          placeholder={placeholder}
        />
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <F label="NAMA MOBIL" field="name" placeholder="Toyota Avanza" required />
        <F label="TIPE" field="type" placeholder="MPV" />

        {/* Harga dengan supir */}
        <div>
          <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">
            HARGA DENGAN SUPIR (Rp)
          </label>
          <div className="flex items-center border border-white/10 bg-white/5">
            <span className="text-white/30 px-3 text-sm font-mono border-r border-white/10">Rp</span>
            <input
              type="number"
              value={form.priceWithDriver}
              onChange={(e) => setForm({ ...form, priceWithDriver: e.target.value })}
              className="bg-transparent text-white w-full px-3 py-2.5 text-sm focus:outline-none"
              placeholder="400000"
            />
          </div>
          <p className="text-white/20 text-xs mt-1">Isi 0 jika tidak menyediakan paket dengan supir</p>
        </div>

        {/* Harga lepas kunci */}
        <div>
          <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">
            HARGA LEPAS KUNCI (Rp)
          </label>
          <div className="flex items-center border border-white/10 bg-white/5">
            <span className="text-white/30 px-3 text-sm font-mono border-r border-white/10">Rp</span>
            <input
              type="number"
              value={form.priceWithoutDriver}
              onChange={(e) => setForm({ ...form, priceWithoutDriver: e.target.value })}
              className="bg-transparent text-white w-full px-3 py-2.5 text-sm focus:outline-none"
              placeholder="300000"
            />
          </div>
          <p className="text-white/20 text-xs mt-1">Isi 0 jika tidak menyediakan paket lepas kunci</p>
        </div>

        <div>
          <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">SATUAN HARGA</label>
          <select
            value={form.priceUnit}
            onChange={(e) => setForm({ ...form, priceUnit: e.target.value })}
            className="w-full bg-dark-700 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none"
          >
            <option value="/hari">/hari</option>
            <option value="/12 jam">/12 jam</option>
            <option value="/jam">/jam</option>
          </select>
        </div>

        <div>
          <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">URUTAN TAMPILAN</label>
          <input
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">STATUS</label>
          <select
            value={form.available ? "1" : "0"}
            onChange={(e) => setForm({ ...form, available: e.target.value === "1" })}
            className="w-full bg-dark-700 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none"
          >
            <option value="1">Tersedia</option>
            <option value="0">Tidak Tersedia</option>
          </select>
        </div>
      </div>

      {/* Fitur */}
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">FITUR (pisahkan dengan koma)</label>
        <input
          value={form.features}
          onChange={(e) => setForm({ ...form, features: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none placeholder-white/20"
          placeholder="AC, GPS, Musik, Kursi Kulit"
        />
      </div>

      {/* Deskripsi */}
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">DESKRIPSI SINGKAT</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none resize-none placeholder-white/20"
          placeholder="Deskripsi singkat tentang mobil ini..."
        />
      </div>

      {/* Video URL */}
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2 flex items-center gap-2">
          <Video size={12} className="text-gold-500" />
          URL VIDEO HALAMAN DETAIL (opsional)
        </label>
        <input
          value={form.videoUrl}
          onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none placeholder-white/20"
          placeholder="https://example.com/video-mobil.mp4"
        />
        <p className="text-white/20 text-xs mt-1">
          Video MP4 yang akan diputar otomatis di header halaman detail mobil. Jika kosong, foto yang dipakai.
        </p>
      </div>

      {/* Image upload */}
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">FOTO MOBIL</label>
        <div className="flex gap-4 items-start">
          {imgPreview ? (
            <img src={imgPreview} alt="preview" className="w-32 h-24 object-cover border border-white/10" onError={(e) => e.target.style.display = "none"} />
          ) : (
            <div className="w-32 h-24 bg-white/5 border border-white/10 flex items-center justify-center">
              <Image size={24} className="text-white/20" />
            </div>
          )}
          <label className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 hover:text-white px-4 py-2.5 text-sm cursor-pointer transition-colors">
            <Upload size={14} /> Pilih Foto
            <input type="file" accept="image/*" onChange={onImg} className="hidden" />
          </label>
        </div>
        <p className="text-white/20 text-xs mt-2">Format: JPG, PNG, WEBP. Max 5MB.</p>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex items-center gap-2 bg-gold-500 text-black px-6 py-2.5 text-sm font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50">
          <Check size={14} /> {loading ? "Menyimpan..." : "Simpan"}
        </button>
        <button type="button" onClick={onCancel}
          className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 hover:text-white px-6 py-2.5 text-sm transition-colors">
          <X size={14} /> Batal
        </button>
      </div>
    </form>
  );
}

export default function ManageCars() {
  const { cars, loading } = useCars();
  const [mode, setMode] = useState("list");
  const [editCar, setEditCar] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleAdd = async (data, imgFile) => {
    setSaving(true);
    try {
      await addCar(data, imgFile);
      toast.success("Mobil berhasil ditambahkan!");
      setMode("list");
    } catch { toast.error("Gagal menambahkan mobil."); }
    finally { setSaving(false); }
  };

  const handleEdit = async (data, imgFile) => {
    setSaving(true);
    try {
      await updateCar(editCar.id, data, imgFile);
      toast.success("Mobil berhasil diperbarui!");
      setMode("list");
    } catch { toast.error("Gagal memperbarui mobil."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (car) => {
    if (!window.confirm(`Hapus ${car.name}?`)) return;
    try {
      await deleteCar(car.id);
      toast.success("Mobil dihapus.");
    } catch { toast.error("Gagal menghapus."); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl tracking-wider text-white">KELOLA MOBIL</h2>
          <p className="text-white/30 text-sm mt-1">{cars.length} unit terdaftar</p>
        </div>
        {mode === "list" && (
          <button onClick={() => setMode("add")}
            className="flex items-center gap-2 bg-gold-500 text-black px-5 py-2.5 text-sm font-semibold hover:bg-gold-400 transition-colors">
            <Plus size={16} /> Tambah Mobil
          </button>
        )}
      </div>

      {mode === "add" && (
        <div className="glass border border-white/10 p-6">
          <h3 className="font-semibold text-white mb-6 text-lg">Tambah Mobil Baru</h3>
          <CarForm onSave={handleAdd} onCancel={() => setMode("list")} loading={saving} />
        </div>
      )}

      {mode === "edit" && editCar && (
        <div className="glass border border-white/10 p-6">
          <h3 className="font-semibold text-white mb-6 text-lg">Edit: {editCar.name}</h3>
          <CarForm initial={editCar} onSave={handleEdit} onCancel={() => setMode("list")} loading={saving} />
        </div>
      )}

      {mode === "list" && (
        <div className="glass border border-white/5 overflow-hidden">
          <table className="w-full admin-table">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono">Foto</th>
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono">Nama</th>
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono hidden md:table-cell">Tipe</th>
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono">Harga Supir</th>
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono hidden lg:table-cell">Lepas Kunci</th>
                <th className="text-white/30 text-left px-6 py-4 text-xs font-mono hidden lg:table-cell">Status</th>
                <th className="text-white/30 text-right px-6 py-4 text-xs font-mono">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center text-white/30 py-12">Memuat...</td></tr>
              ) : cars.length === 0 ? (
                <tr><td colSpan={7} className="text-center text-white/30 py-12">Belum ada mobil. Tambahkan sekarang!</td></tr>
              ) : (
                cars.map((car) => (
                  <tr key={car.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-6 py-4">
                      <img src={car.image || ""} alt={car.name} className="w-16 h-12 object-cover bg-white/5"
                        onError={(e) => { e.target.style.display = "none"; }} />
                    </td>
                    <td className="px-6 py-4 text-white font-medium">{car.name}</td>
                    <td className="px-6 py-4 text-white/40 text-sm hidden md:table-cell">{car.type}</td>
                    <td className="px-6 py-4 text-gold-500 font-mono text-sm">
                      {car.priceWithDriver > 0 ? `Rp ${(car.priceWithDriver).toLocaleString("id-ID")}` : <span className="text-white/20">—</span>}
                    </td>
                    <td className="px-6 py-4 text-white font-mono text-sm hidden lg:table-cell">
                      {(car.priceWithoutDriver || car.price) > 0
                        ? `Rp ${(car.priceWithoutDriver || car.price).toLocaleString("id-ID")}`
                        : <span className="text-white/20">—</span>}
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className={`text-xs px-2 py-1 ${car.available ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                        {car.available ? "Tersedia" : "Tidak"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => { setEditCar(car); setMode("edit"); }}
                          className="text-white/40 hover:text-gold-400 transition-colors p-1.5 hover:bg-white/5 rounded">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(car)}
                          className="text-white/40 hover:text-red-400 transition-colors p-1.5 hover:bg-red-500/10 rounded">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
