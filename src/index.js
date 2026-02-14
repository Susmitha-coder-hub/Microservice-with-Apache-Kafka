const express = require('express');
const { connectProducer } = require('./kafka/producer');
const { connectConsumer, getProcessedEvents } = require('./kafka/consumer');
const { generateAndSendEvent } = require('./services/eventService');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// API Endpoints
app.post('/events/generate', async (req, res) => {
    try {
        const event = await generateAndSendEvent(req.body);
        return res.status(201).json({
            message: 'Event published successfully',
            eventId: event.eventId
        });
    } catch (error) {
        console.error('API Error (POST /events/generate):', error.message);
        if (error.message.includes('required')) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/events/processed', (req, res) => {
    const events = getProcessedEvents();
    return res.json(events);
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// Startup logic
const start = async () => {
    await connectProducer();
    await connectConsumer();

    app.listen(port, () => {
        console.log(`Application service running on port ${port}`);
    });
};

if (require.main === module) {
    start().catch(err => {
        console.error('Failed to start application:', err);
        process.exit(1);
    });
}

module.exports = app;
