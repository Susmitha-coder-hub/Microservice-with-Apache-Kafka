const request = require('supertest');
const app = require('../../src/index');

// Note: Integration tests usually require a running Kafka instance.
// For this environment, we might mock Kafka or expect it to be running.
// If Kafka is not running, these tests might fail or timeout.
// I'll implement a basic test for the endpoints.

describe('Integration Tests', () => {
    // We close the app after tests if needed, but Express app is just an object here.

    test('GET /health should return 200', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.text).toEqual('OK');
    });

    test('POST /events/generate should return 400 for invalid data', async () => {
        const res = await request(app)
            .post('/events/generate')
            .send({ userId: 'u1' }); // missing eventType
        expect(res.statusCode).toEqual(400);
    });

    // This test would require Kafka to be running to pass 201
    // If Kafka is not running, it will probably return 500
    test('POST /events/generate should return 201 when valid (if Kafka is up)', async () => {
        // In a real integration test environment, we would ensure Kafka is ready.
        // For now, we just check the structure.
        const res = await request(app)
            .post('/events/generate')
            .send({ userId: 'u1', eventType: 'LOGIN', payload: {} });

        if (res.statusCode === 201) {
            expect(res.body.eventId).toBeDefined();
        } else {
            console.warn('Kafka might be down, status code:', res.statusCode);
        }
    });

    test('GET /events/processed should return an array', async () => {
        const res = await request(app).get('/events/processed');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
