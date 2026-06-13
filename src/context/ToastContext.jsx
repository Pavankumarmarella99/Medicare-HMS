import { createContext, useCallback, useContext, useState } from "react";
import Icon from "../components/ui/Icon";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, msg = "", type = "s") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3400);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="tc">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            <div className="ti">
              {t.type === "s" ? (
                <Icon name="check" size={14} />
              ) : t.type === "e" ? (
                <Icon name="close" size={14} />
              ) : (
                <Icon name="info" size={14} />
              )}
            </div>
            <div>
              <div className="tt">{t.title}</div>
              {t.msg && <div className="tm2">{t.msg}</div>}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
