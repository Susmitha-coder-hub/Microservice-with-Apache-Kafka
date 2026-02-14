const { Kafka } = require('kafkajs');
require('dotenv').config();

const kafka = new Kafka({
    clientId: process.env.KAFKA_CLIENT_ID || 'user-activity-service',
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    retry: {
        initialRetryTime: 100,
        retries: 8
    }
});

const producer = kafka.producer();

const connectProducer = async () => {
    try {
        await producer.connect();
        console.log('Kafka Producer connected');
    } catch (error) {
        console.error('Error connecting to Kafka Producer:', error);
        process.exit(1);
    }
};

const sendEvent = async (topic, event) => {
    try {
        await producer.send({
            topic,
            messages: [
                { value: JSON.stringify(event.toJSON()) }
            ],
        });
        console.log(`Event sent to topic ${topic}: ${event.eventId}`);
    } catch (error) {
        console.error(`Error sending event to topic ${topic}:`, error);
        throw error;
    }
};

module.exports = { connectProducer, sendEvent };
