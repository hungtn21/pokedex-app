import { createContext, useState, useContext, useCallback } from "react";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // Thêm toast mới
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    const newToast = { id, message, type };

    setToasts((prev) => [...prev, newToast]);

    // Tự động xóa sau 3 giây
    setTimeout(() => {
      removeToast(id);
    }, 3000);

    return id;
  }, []);

  // Xóa toast
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Các helper methods
  const success = useCallback(
    (message) => addToast(message, "success"),
    [addToast],
  );
  const error = useCallback(
    (message) => addToast(message, "error"),
    [addToast],
  );
  const info = useCallback((message) => addToast(message, "info"), [addToast]);
  const warning = useCallback(
    (message) => addToast(message, "warning"),
    [addToast],
  );

  const value = {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    info,
    warning,
  };

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
