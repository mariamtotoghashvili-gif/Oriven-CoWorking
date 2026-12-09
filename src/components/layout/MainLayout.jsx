import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Toast } from "../ui/Toast";
import { useOrivenStore } from "../../app/useOrivenStore";

export function MainLayout() {
  const fetchInitialData = useOrivenStore((state) => state.fetchInitialData);
  const error = useOrivenStore((state) => state.error);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  return (
    <div className="flex min-h-screen flex-col bg-sage-mist text-emerald-deep">
      <Navbar />

      {error && (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm font-medium text-amber-900">
          {error}
        </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <Toast />
    </div>
  );
}