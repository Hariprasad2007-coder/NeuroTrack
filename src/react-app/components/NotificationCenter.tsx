import { Bell, Coffee, Moon, Wind, Eye, Sparkles } from 'lucide-react';
import { useState } from 'react';
import NotificationCard from './NotificationCard';
import RecoveryModal from './RecoveryModal';
import { useBurnout } from '@/react-app/contexts/BurnoutContext';

const iconMap = {
  break: Coffee,
  eye_rest: Eye,
  sleep: Moon,
  breathing: Wind,
  success: Sparkles,
  focus: Sparkles,
};

const typeMap = {
  break: 'warning' as const,
  eye_rest: 'suggestion' as const,
  sleep: 'info' as const,
  breathing: 'suggestion' as const,
  success: 'success' as const,
  focus: 'info' as const,
};

export default function NotificationCenter() {
  const { notifications: rawNotifications, dismissNotification, unreadCount } = useBurnout();
  const [activeModal, setActiveModal] = useState<'breathing' | 'eye_rest' | 'focus_music' | 'pomodoro' | null>(null);

  const handleNotificationAction = (notificationType: string) => {
    switch (notificationType) {
      case 'break':
        setActiveModal('pomodoro');
        break;
      case 'eye_rest':
        setActiveModal('eye_rest');
        break;
      case 'breathing':
        setActiveModal('breathing');
        break;
      default:
        // For other notification types, just mark as handled
        break;
    }
  };

  const notifications = rawNotifications
    .filter(n => !n.is_dismissed)
    .map(n => ({
      id: n.id.toString(),
      title: n.title,
      message: n.message,
      icon: iconMap[n.notification_type],
      type: typeMap[n.notification_type],
      actionLabel: n.action_label,
      action: () => handleNotificationAction(n.notification_type),
      onDismiss: () => dismissNotification(n.id),
    }));

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-[28px] p-8 shadow-[0_8px_30px_rgba(147,112,219,0.12)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-indigo-300 to-purple-400 p-2.5 rounded-2xl relative">
          <Bell className="w-6 h-6 text-white" strokeWidth={1.5} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-400 rounded-full text-[10px] text-white flex items-center justify-center font-semibold">
              {unreadCount}
            </span>
          )}
        </div>
        <h2 className="text-2xl font-semibold text-gray-800">Wellness Alerts</h2>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            title={notification.title}
            message={notification.message}
            icon={notification.icon}
            type={notification.type}
            actionLabel={notification.actionLabel}
            onAction={notification.action}
            onDismiss={notification.onDismiss}
          />
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-gradient-to-br from-emerald-200 to-teal-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />
          </div>
          <p className="text-gray-600 text-sm">All clear! No alerts at the moment.</p>
        </div>
      )}

      {activeModal && (
        <RecoveryModal
          type={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
