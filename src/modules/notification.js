/**
 * Notification System Module
 * Handles all notification displays
 */

export class NotificationSystem {
  constructor() {
    this.notification = document.getElementById('notification');
    this.timeout = null;
  }

  show(message, type = 'info') {
    if (!this.notification) return;

    this.notification.textContent = message;
    this.notification.className = `notification ${type} show`;

    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      this.hide();
    }, 5000);
  }

  hide() {
    if (this.notification) {
      this.notification.classList.remove('show');
    }
  }
}

export const notification = new NotificationSystem();
