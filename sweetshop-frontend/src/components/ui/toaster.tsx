import { useToast } from "./use-toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            min-w-[300px] rounded-lg border p-4 shadow-lg animate-in slide-in-from-top-5
            ${
              toast.variant === "destructive"
                ? "bg-destructive text-destructive-foreground border-destructive"
                : "bg-background text-foreground border-border"
            }
          `}
        >
          <p className="text-sm font-semibold">{toast.title}</p>
        </div>
      ))}
    </div>
  );
}