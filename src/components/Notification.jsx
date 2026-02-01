/**
 * Notification Component
 * Displays temporary messages to user
 */
export function Notification({ notification, onClose }) {
  if (!notification) return null;

  return (
    <div class={`notification ${notification.type} show`}>
      {notification.message}
    </div>
  );
}
