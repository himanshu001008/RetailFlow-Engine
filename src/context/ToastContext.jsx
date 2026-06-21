import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';
const ToastContext = createContext(undefined);
export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const addToast = useCallback((message, type) => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4000);
    }, []);
    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };
    return (<ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            zIndex: 9999,
        }}>
        {toasts.map(t => (<div key={t.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                borderLeft: `4px solid ${t.type === 'success' ? 'var(--success-color)' : t.type === 'error' ? 'var(--danger-color)' : 'var(--primary-color)'}`,
                animation: 'fadeIn 0.3s ease-out',
                minWidth: '250px'
            }}>
            {t.type === 'success' ? <CheckCircle2 size={20} color="var(--success-color)"/> :
                t.type === 'error' ? <AlertCircle size={20} color="var(--danger-color)"/> :
                    <Info size={20} color="var(--primary-color)"/>}
            <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: 500 }}>{t.message}</span>
            <button onClick={() => removeToast(t.id)} style={{ color: 'var(--text-muted)' }}>
              <X size={16}/>
            </button>
          </div>))}
      </div>
    </ToastContext.Provider>);
};
export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context)
        throw new Error('useToast must be used within ToastProvider');
    return context;
};
