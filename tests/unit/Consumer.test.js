const { getProcessedEvents } = require('../../src/kafka/consumer');
// Note: We need a way to mock the consumer run or test the internal state.
// Since processedEvents is internal to consumer.js, we might need to expose it for testing or test via mocks.
// For this task, I'll test the getProcessedEvents functionality.

describe('Consumer Storage', () => {
    test('should return empty array initially', () => {
        expect(getProcessedEvents()).toEqual([]);
    });
});
