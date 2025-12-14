import { useState, useCallback } from "react";

type ToastType = {
  id: string;
  title: string;
  variant?: "default" | "destructive";
  description?: string;
};

let toastCount = 0;

const listeners: Array<(toasts: ToastType[]) => void> = [];
let toastsState: ToastType[] = [];

function notify() {
  listeners.forEach((listener) => listener(toastsState));
}

export function toast({
  title,
  description,
  variant = "default",
}: {
  title: string;
  description?: string;
  variant?: "default" | "destructive";
}) {

  const id = `toast-${++toastCount}`;
toastsState = [...toastsState, { id, title, description, variant }];
  notify();

  setTimeout(() => {
    toastsState = toastsState.filter((t) => t.id !== id);
    notify();
  }, 3000);
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastType[]>(toastsState);

  const subscribe = useCallback((callback: (toasts: ToastType[]) => void) => {
    listeners.push(callback);
    return () => {
      const index = listeners.indexOf(callback);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  useState(() => {
    const unsubscribe = subscribe(setToasts);
    return unsubscribe;
  });

  return { toasts, toast };
}