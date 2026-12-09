import { CheckCircle2, Info, X } from "lucide-react";
import { useOrivenStore } from "../../app/useOrivenStore";

export function Toast() {
  const toast = useOrivenStore((state) => state.toast);
  const clearToast = useOrivenStore((state) => state.clearToast);

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-gold/40 bg-emerald-deep px-5 py-3.5 text-white shadow-luxury transition-all">
      {isSuccess ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
      ) : (
        <Info className="h-5 w-5 shrink-0 text-gold-light" />
      )}
      <p className="text-sm font-medium tracking-wide">{toast.message}</p>
      <button
        onClick={clearToast}
        aria-label="Close notification"
        className="ml-2 rounded-lg p-1 text-white/70 transition hover:bg-white/10 hover:text-gold"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}