const UserEvent = require('../models/UserEvent');
const { sendEvent } = require('../kafka/producer');
require('dotenv').config();

const topic = process.env.KAFKA_TOPIC || 'user-activity-events';

const generateAndSendEvent = async (eventData) => {
    UserEvent.validate(eventData);
    const event = new UserEvent(eventData);
    await sendEvent(topic, event);
    return event;
};

module.exports = { generateAndSendEvent };
