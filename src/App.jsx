// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FleetSection from "./components/FleetSection";
import PriceSection from "./components/PriceSection";
import ArticlesSection from "./components/ArticlesSection";
import ContactSection from "./components/ContactSection";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import CarDetailPage from "./pages/CarDetailPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import { useEffect } from "react";
import { seedInitialData } from "./hooks/useFirestore";

function HomePage() {
  useEffect(() => {
    seedInitialData().catch(() => {});
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <FleetSection />
      <PriceSection />
      <ArticlesSection />
      <ContactSection />
    </>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/admin" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/mobil/:id" element={<CarDetailPage />} />
      <Route path="/artikel/:id" element={<ArticleDetailPage />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1A1A1A",
            color: "#ffffff",
            border: "1px solid rgba(245,200,66,0.3)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#F5C842", secondary: "#000" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />
    </AuthProvider>
  );
}
