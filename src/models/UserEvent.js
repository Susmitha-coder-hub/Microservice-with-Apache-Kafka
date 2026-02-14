const crypto = require('crypto');

class UserEvent {
  constructor({ userId, eventType, payload = {}, eventId, timestamp }) {
    this.eventId = eventId || crypto.randomUUID();
    this.userId = userId;
    this.eventType = eventType;
    this.timestamp = timestamp || new Date().toISOString();
    this.payload = payload;
  }

  static validate(data) {
    const { userId, eventType } = data;
    if (!userId || typeof userId !== 'string') {
      throw new Error('userId is required and must be a string');
    }
    const allowedTypes = ['LOGIN', 'LOGOUT', 'PRODUCT_VIEW'];
    if (!eventType || !allowedTypes.includes(eventType)) {
      throw new Error(`eventType is required and must be one of: ${allowedTypes.join(', ')}`);
    }
  }

  toJSON() {
    return {
      eventId: this.eventId,
      userId: this.userId,
      eventType: this.eventType,
      timestamp: this.timestamp,
      payload: this.payload
    };
  }
}

module.exports = UserEvent;
