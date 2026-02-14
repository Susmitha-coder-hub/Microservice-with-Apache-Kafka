# System Architecture

## Overview
The microservice is designed as a single unit containing both producer and consumer logic, facilitating easy deployment and horizontal scaling (though the in-memory store is local to each instance).

## Components

### 1. REST API (Express)
Handles incoming requests to generate events and query processed data.

### 2. Kafka Producer
Enriches raw user data with a UUID (`eventId`) and ISO timestamp, then publishes it to the `user-activity-events` topic.

### 3. Kafka Consumer
Subscribes to the `user-activity-events` topic as part of the `user-activity-consumer-group`. It implements **Idempotency** by checking the `eventId` against a local Map before processing.

### 4. In-Memory Store
A simple `Map` used to store unique events. In a production environment, this would be replaced by a persistent database (e.g., PostgreSQL or MongoDB).

## Event Schema
```json
{
  "eventId": "UUID_STRING",
  "userId": "STRING",
  "eventType": "LOGIN | LOGOUT | PRODUCT_VIEW",
  "timestamp": "ISO_8601_STRING",
  "payload": {}
}
```

## Resiliency
- **Retries**: The producer is configured with exponential backoff for transient Kafka failures.
- **Error Handling**: Malformed messages are logged and skipped by the consumer to prevent service crashes.
