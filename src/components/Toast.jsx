import React from 'react';
import { useApp } from '../context/AppContext';
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo, FiX } from 'react-icons/fi';

const ToastContainer = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'error':
        return <FiXCircle className="w-5 h-5 text-rose-500" />;
      case 'warning':
        return <FiAlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <FiInfo className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgClass = (type) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/20 dark:border-emerald-500/10 bg-white dark:bg-slate-900 shadow-emerald-500/5';
      case 'error':
        return 'border-rose-500/20 dark:border-rose-500/10 bg-white dark:bg-slate-900 shadow-rose-500/5';
      case 'warning':
        return 'border-amber-500/20 dark:border-amber-500/10 bg-white dark:bg-slate-900 shadow-amber-500/5';
      default:
        return 'border-blue-500/20 dark:border-blue-500/10 bg-white dark:bg-slate-900 shadow-blue-500/5';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 rounded-xl border shadow-xl transition-all duration-300 transform translate-y-0 scale-100 opacity-100 pointer-events-auto ${getBgClass(
            toast.type
          )}`}
          role="alert"
        >
          <div className="flex-shrink-0 mt-0.5">{getIcon(toast.type)}</div>
          <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">
            {toast.message}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
