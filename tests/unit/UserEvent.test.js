const UserEvent = require('../../src/models/UserEvent');

describe('UserEvent Model', () => {
    test('should create a valid UserEvent object', () => {
        const data = { userId: 'u1', eventType: 'LOGIN', payload: { browser: 'chrome' } };
        const event = new UserEvent(data);

        expect(event.userId).toBe('u1');
        expect(event.eventType).toBe('LOGIN');
        expect(event.payload).toEqual({ browser: 'chrome' });
        expect(event.eventId).toBeDefined();
        expect(event.timestamp).toBeDefined();
    });

    test('should throw error for missing userId', () => {
        const data = { eventType: 'LOGIN' };
        expect(() => UserEvent.validate(data)).toThrow('userId is required');
    });

    test('should throw error for invalid eventType', () => {
        const data = { userId: 'u1', eventType: 'INVALID' };
        expect(() => UserEvent.validate(data)).toThrow('eventType is required and must be one of');
    });
});
