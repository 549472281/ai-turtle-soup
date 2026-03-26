import React, { useEffect, useState } from 'react';

interface NotificationProps {
  message: string;
  type?: 'error' | 'success' | 'info';
  duration?: number;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ 
  message, 
  type = 'error', 
  duration = 3000, 
  onClose 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onClose(), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getTypeStyles = () => {
    switch (type) {
      case 'error':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      case 'success':
        return 'bg-green-500/20 text-green-400 border border-green-500/30';
      case 'info':
        return 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30';
      default:
        return 'bg-slate-500/20 text-slate-400 border border-slate-500/30';
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'error':
        return '❌';
      case 'success':
        return '✅';
      case 'info':
        return 'ℹ️';
      default:
        return '📌';
    }
  };

  return (
    <div 
      className={`fixed top-4 right-4 z-50 max-w-md ${getTypeStyles()} rounded-lg p-4 shadow-lg transition-all duration-300 ease-in-out ${isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-full scale-95'}`}
    >
      <div className="flex items-start gap-3">
        <div className="text-lg flex-shrink-0">
          {getTypeIcon()}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button 
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => onClose(), 300);
          }}
          className="ml-2 text-slate-400 hover:text-slate-300 transition-colors focus:outline-none"
          aria-label="关闭通知"
        >
          <span className="text-xl">×</span>
        </button>
      </div>
    </div>
  );
};

export default Notification;