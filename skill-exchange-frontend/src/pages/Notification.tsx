
import {
  Bell,
  CheckCircle2,
  MessageCircle,
  Handshake,
  Star,
  Clock,
} from 'lucide-react';

const notifications = [
  {
    id: 1,
    title: 'New exchange request',
    description: 'Someone is interested in exchanging skills with you.',
    time: 'Recently',
    icon: Handshake,
  },
  {
    id: 2,
    title: 'New message',
    description: 'You have received a new message from your connection.',
    time: 'Today',
    icon: MessageCircle,
  },
  {
    id: 3,
    title: 'Share your experience',
    description: 'Your completed exchange is ready for a review.',
    time: 'Yesterday',
    icon: Star,
  },
];

export default function Notifications() {
  return (
    <div className="notifications-page">
      <div className="notifications-heading">
        <div>
          <span className="notifications-eyebrow">YOUR ACTIVITY</span>
          <h1>Notifications</h1>
          <p>Stay updated with your skill exchange activities.</p>
        </div>
        <Bell size={30} />
      </div>

      <div className="notifications-list">
        {notifications.map((notification) => {
          const Icon = notification.icon;

          return (
            <div className="notification-card" key={notification.id}>
              <div className="notification-icon">
                <Icon size={21} />
              </div>

              <div className="notification-details">
                <strong>{notification.title}</strong>
                <p>{notification.description}</p>
                <span>
                  <Clock size={13} /> {notification.time}
                </span>
              </div>

              <CheckCircle2 className="notification-check" size={19} />
            </div>
          );
        })}
      </div>

      <p className="notifications-demo-note">
        Demo notifications — connect your notification API to display live
        account activity.
      </p>
    </div>
  );
}
