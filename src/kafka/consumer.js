const { Kafka } = require('kafkajs');
require('dotenv').config();

const kafka = new Kafka({
    clientId: process.env.KAFKA_CLIENT_ID || 'user-activity-service',
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
});

const consumer = kafka.consumer({ groupId: process.env.KAFKA_GROUP_ID || 'user-activity-consumer-group' });

// In-memory storage for processed events
const processedEvents = new Map();

const connectConsumer = async () => {
    try {
        await consumer.connect();
        console.log('Kafka Consumer connected');
        await consumer.subscribe({ topic: process.env.KAFKA_TOPIC || 'user-activity-events', fromBeginning: true });

        await consumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const eventData = JSON.parse(message.value.toString());
                const { eventId, userId, eventType } = eventData;

                // Idempotency check
                if (processedEvents.has(eventId)) {
                    console.log(`Duplicate event ignored: ${eventId}`);
                    return;
                }

                // Process event
                console.log(`Processed Event: ID=${eventId}, User=${userId}, Type=${eventType}`);

                // Store in memory
                processedEvents.set(eventId, eventData);
            },
        });
    } catch (error) {
        console.error('Error in Kafka Consumer:', error);
    }
};

const getProcessedEvents = () => {
    return Array.from(processedEvents.values());
};

module.exports = { connectConsumer, getProcessedEvents };
