import { LucideIcon, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface NotificationCardProps {
  title: string;
  message: string;
  icon: LucideIcon;
  type: 'info' | 'warning' | 'success' | 'suggestion';
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export default function NotificationCard({ 
  title, 
  message, 
  icon: Icon, 
  type,
  actionLabel,
  onAction,
  onDismiss 
}: NotificationCardProps) {
  const [dismissed, setDismissed] = useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  if (dismissed) return null;

  const styles = {
    info: {
      bg: 'from-blue-100/80 to-cyan-100/80',
      iconBg: 'from-blue-300 to-cyan-400',
      text: 'text-blue-800',
      button: 'from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600'
    },
    warning: {
      bg: 'from-orange-100/80 to-amber-100/80',
      iconBg: 'from-orange-300 to-amber-400',
      text: 'text-orange-800',
      button: 'from-orange-400 to-amber-500 hover:from-orange-500 hover:to-amber-600'
    },
    success: {
      bg: 'from-emerald-100/80 to-teal-100/80',
      iconBg: 'from-emerald-300 to-teal-400',
      text: 'text-emerald-800',
      button: 'from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600'
    },
    suggestion: {
      bg: 'from-violet-100/80 to-purple-100/80',
      iconBg: 'from-violet-300 to-purple-400',
      text: 'text-violet-800',
      button: 'from-violet-400 to-purple-500 hover:from-violet-500 hover:to-purple-600'
    }
  };

  const style = styles[type];

  return (
    <div className={`bg-gradient-to-r ${style.bg} backdrop-blur-sm rounded-[24px] p-5 shadow-[0_6px_24px_rgba(147,112,219,0.1)] border border-white/40`}>
      <div className="flex gap-4">
        <div className={`bg-gradient-to-br ${style.iconBg} p-2.5 rounded-2xl h-fit flex-shrink-0`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className={`font-semibold ${style.text}`}>{title}</h3>
            <button 
              onClick={handleDismiss}
              className={`p-1 hover:bg-white/40 rounded-lg transition-colors flex-shrink-0 ${style.text}`}
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
          
          <p className={`text-sm ${style.text} opacity-90 mb-4 leading-relaxed`}>
            {message}
          </p>

          {actionLabel && (
            <button 
              onClick={onAction}
              className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${style.button} text-white text-sm font-medium rounded-full shadow-md transition-all duration-200`}
            >
              <span>{actionLabel}</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
