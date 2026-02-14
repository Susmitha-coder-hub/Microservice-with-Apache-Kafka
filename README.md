# User Activity Microservice

A foundational event-driven microservice built with Node.js and Apache Kafka. It demonstrates producer-consumer patterns, idempotency, and containerization.

## Features
- **Kafka Producer**: Publishes user events to a Kafka topic.
- **Kafka Consumer**: Processes events with idempotency and stores them in memory.
- **REST API**: 
  - `POST /events/generate`: Create and publish a new event.
  - `GET /events/processed`: List all unique events processed by the consumer.
- **Containerized**: Fully managed via Docker Compose.

## Setup & Running

### Prerequisites
- Docker and Docker Compose

### Start the Application
1. Clone the repository.
2. Run the following command:
   ```bash
   docker-compose up --build
   ```
3. The API will be available at `http://localhost:3000`.

### Verify Functionality
1. **Generate an Event**:
   ```bash
   curl -X POST http://localhost:3000/events/generate \
     -H "Content-Type: application/json" \
     -d '{"userId": "user123", "eventType": "LOGIN", "payload": {"device": "mobile"}}'
   ```
2. **Query Processed Events**:
   ```bash
   curl http://localhost:3000/events/processed
   ```

## Running Tests

### Unit Tests
Run locally:
```bash
npm test
```

### Integration Tests
Run within the Docker environment:
```bash
docker-compose exec app-service npm run test:integration
```

## API Documentation

### POST /events/generate
- **Body**:
  ```json
  {
    "userId": "STRING",
    "eventType": "LOGIN | LOGOUT | PRODUCT_VIEW",
    "payload": {}
  }
  ```
- **Response**: `201 Created` with `eventId`.

### GET /events/processed
- **Response**: `200 OK` with JSON array of unique processed events.
