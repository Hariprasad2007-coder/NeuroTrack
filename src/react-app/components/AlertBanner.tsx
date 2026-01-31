import { Info, X } from 'lucide-react';
import { useState } from 'react';

interface AlertBannerProps {
  message: string;
  type?: 'info' | 'warning' | 'success';
}

export default function AlertBanner({ message, type = 'info' }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const styles = {
    info: 'from-blue-200 to-cyan-200 text-blue-800',
    warning: 'from-orange-200 to-amber-200 text-orange-800',
    success: 'from-emerald-200 to-teal-200 text-emerald-800',
  };

  return (
    <div className={`bg-gradient-to-r ${styles[type]} rounded-[24px] p-4 shadow-[0_4px_20px_rgba(147,112,219,0.1)] flex items-center justify-between gap-3`}>
      <div className="flex items-center gap-3">
        <Info className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
        <p className="text-sm font-medium">{message}</p>
      </div>
      <button 
        onClick={() => setDismissed(true)}
        className="p-1 hover:bg-white/30 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
