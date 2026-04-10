// src/hooks/useFirestore.js
import { useState, useEffect } from "react";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";

// ─── CLOUDINARY UPLOAD ────────────────────────────────────
// Set your Cloudinary credentials in .env:
//   VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
//   VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset
async function uploadToCloudinary(file, folder = "cars") {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary belum dikonfigurasi. Tambahkan VITE_CLOUDINARY_CLOUD_NAME dan VITE_CLOUDINARY_UPLOAD_PRESET di file .env"
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", `924rental/${folder}`);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || "Upload ke Cloudinary gagal.");
  }

  const data = await res.json();
  return data.secure_url;
}

// ─── CARS ─────────────────────────────────────────────────
export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "cars"), orderBy("order", "asc"));
    const unsub = onSnapshot(q, (snap) => {
      setCars(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  return { cars, loading };
}

export async function addCar(data, imageFile) {
  const docRef = await addDoc(collection(db, "cars"), { ...data, createdAt: new Date() });
  if (imageFile) {
    const url = await uploadToCloudinary(imageFile, "cars");
    await updateDoc(docRef, { image: url });
  }
  return docRef.id;
}

export async function updateCar(id, data, imageFile) {
  const docRef = doc(db, "cars", id);
  if (imageFile) {
    const url = await uploadToCloudinary(imageFile, "cars");
    data.image = url;
  }
  await updateDoc(docRef, data);
}

export async function deleteCar(id) {
  await deleteDoc(doc(db, "cars", id));
  // Note: Cloudinary deletion requires server-side API (signed request).
  // Gambar di Cloudinary perlu dihapus manual dari Cloudinary dashboard
  // atau via backend/serverless function jika diperlukan.
}

// ─── SETTINGS ─────────────────────────────────────────────
export function useSettings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "main"), (snap) => {
      setSettings(snap.exists() ? snap.data() : {});
      setLoading(false);
    });
    return unsub;
  }, []);

  return { settings, loading };
}

export async function updateSettings(data) {
  await setDoc(doc(db, "settings", "main"), data, { merge: true });
}

// ─── ARTICLES ─────────────────────────────────────────────
export function useArticles(limitCount = 100) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setArticles(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  return { articles, loading };
}

export async function addArticle(data, imageFile) {
  const docRef = await addDoc(collection(db, "articles"), {
    ...data,
    createdAt: new Date(),
    published: true,
  });
  if (imageFile) {
    const url = await uploadToCloudinary(imageFile, "articles");
    await updateDoc(docRef, { image: url });
  }
  return docRef.id;
}

export async function updateArticle(id, data, imageFile) {
  const docRef = doc(db, "articles", id);
  if (imageFile) {
    const url = await uploadToCloudinary(imageFile, "articles");
    data.image = url;
  }
  await updateDoc(docRef, { ...data, updatedAt: new Date() });
}

export async function deleteArticle(id) {
  await deleteDoc(doc(db, "articles", id));
  // Gambar di Cloudinary perlu dihapus manual atau via server-side API
}

export async function getArticle(id) {
  const snap = await getDoc(doc(db, "articles", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// ─── SEED DATA ────────────────────────────────────────────
export async function seedInitialData() {
  const carsSnap = await getDocs(collection(db, "cars"));
  if (carsSnap.empty) {
    const initialCars = [
      { name: "Toyota Avanza", type: "MPV", price: 300000, priceUnit: "/hari", available: true, order: 1, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Toyota_Avanza_E_M%2FA_%28facelift%2C_second_generation%29%2C_front_8.28.19.jpg/1280px-Toyota_Avanza_E_M%2FA_%28facelift%2C_second_generation%29%2C_front_8.28.19.jpg", features: ["AC", "GPS", "Musik"] },
      { name: "Mitsubishi Xpander", type: "MPV", price: 450000, priceUnit: "/hari", available: true, order: 2, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Mitsubishi_Xpander_Cross_AT_%28facelift%2C_second_generation%29%2C_front_11.22.21.jpg/1280px-Mitsubishi_Xpander_Cross_AT_%28facelift%2C_second_generation%29%2C_front_11.22.21.jpg", features: ["AC", "GPS", "Kursi Kulit"] },
      { name: "Toyota Innova", type: "MPV Premium", price: 600000, priceUnit: "/hari", available: true, order: 3, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Toyota_Kijang_Innova_Zenix_G_AT_%28second_generation%29%2C_front_8.28.22.jpg/1280px-Toyota_Kijang_Innova_Zenix_G_AT_%28second_generation%29%2C_front_8.28.22.jpg", features: ["AC", "GPS", "Premium Audio", "Full Fasilitas"] },
      { name: "Daihatsu Sigra", type: "City Car", price: 250000, priceUnit: "/hari", available: true, order: 4, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Daihatsu_Sigra_X_M%2FA_%282019%2C_facelift%29%2C_front_8.28.19.jpg/1280px-Daihatsu_Sigra_X_M%2FA_%282019%2C_facelift%29%2C_front_8.28.19.jpg", features: ["AC", "Musik"] },
    ];
    for (const car of initialCars) {
      await addDoc(collection(db, "cars"), { ...car, createdAt: new Date() });
    }
  }

  const settingsSnap = await getDoc(doc(db, "settings", "main"));
  if (!settingsSnap.exists()) {
    await setDoc(doc(db, "settings", "main"), {
      phone: "6281234567890",
      whatsapp: "6281234567890",
      address: "Jl. Contoh No. 924, Medan, Sumatera Utara",
      email: "info@924sewamobil.com",
      instagram: "@924sewamobil",
      heroTitle: "Perjalanan Terbaik Dimulai Dari Sini",
      heroSubtitle: "Armada lengkap, harga terjangkau, layanan 24 jam di Medan",
    });
  }
}
