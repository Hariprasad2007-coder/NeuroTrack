import { Play, Wind, Eye, Music, Timer, Sparkles } from 'lucide-react';
import { useState } from 'react';
import RecoveryModal from './RecoveryModal';

interface ActionButtonProps {
  icon: typeof Play;
  label: string;
  gradient: string;
  onClick: () => void;
}

function ActionButton({ icon: Icon, label, gradient, onClick }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-r ${gradient} text-white rounded-[20px] p-4 shadow-[0_6px_24px_rgba(147,112,219,0.15)] hover:shadow-[0_8px_32px_rgba(147,112,219,0.25)] transition-all duration-200 flex flex-col items-center gap-2 hover:scale-105 active:scale-95`}
    >
      <Icon className="w-6 h-6" strokeWidth={1.5} />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

export default function QuickActions() {
  const [activeModal, setActiveModal] = useState<'breathing' | 'eye_rest' | 'focus_music' | 'pomodoro' | null>(null);

  return (
    <>
      <div className="bg-white/60 backdrop-blur-sm rounded-[24px] p-6 shadow-[0_8px_30px_rgba(147,112,219,0.08)]">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-violet-500" strokeWidth={1.5} />
          <h3 className="text-lg font-semibold text-gray-800">Quick Recovery</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <ActionButton
            icon={Wind}
            label="Breathe"
            gradient="from-cyan-300 to-blue-400"
            onClick={() => setActiveModal('breathing')}
          />
          <ActionButton
            icon={Eye}
            label="Eye Rest"
            gradient="from-emerald-300 to-teal-400"
            onClick={() => setActiveModal('eye_rest')}
          />
          <ActionButton
            icon={Music}
            label="Focus Music"
            gradient="from-violet-300 to-purple-400"
            onClick={() => setActiveModal('focus_music')}
          />
          <ActionButton
            icon={Timer}
            label="Pomodoro"
            gradient="from-rose-300 to-pink-400"
            onClick={() => setActiveModal('pomodoro')}
          />
        </div>
      </div>

      {activeModal && (
        <RecoveryModal
          type={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}
