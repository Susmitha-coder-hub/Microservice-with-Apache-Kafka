# Apache Kafka Core Event-Driven Microservice

## 🚀 Overview
This project is a robust, production-ready microservice demonstrating an **Event-Driven Architecture** using **Apache Kafka**. It functions as both a Producer (via REST API) and a Consumer (with built-in idempotency), providing a foundation for scalable, decoupled distributed systems.

---

## 🏗️ Architecture
The service is built with Node.js and integrates seamlessly with Kafka and Zookeeper.

### System Flow
1. **Producer**: Exposes a REST API. When a user event is triggered, it validates the input, generates a unique `eventId` and `timestamp`, and publishes the message to the `user-activity-events` Kafka topic.
2. **Kafka Broker**: Acts as the message backbone, ensuring durability and high availability.
3. **Consumer**: Subscribes to the same topic. It processes incoming events, logs them, and stores them in an in-memory data structure.
4. **Idempotency**: The consumer uses a `Map` to track processed `eventId`s. If a message is redelivered (e.g., due to network retry), it is detected and ignored.

### Component Diagram
```mermaid
graph LR
    User([User/Client]) -- POST /events/generate --> API[Express API]
    API -- Publish --> Producer[Kafka Producer]
    Producer -- Message --> Kafka{Kafka Cluster}
    Kafka -- Push --> Consumer[Kafka Consumer]
    Consumer -- Check ID --> Idempotency{Idempotency Check}
    Idempotency -- New --> Store[(In-Memory Store)]
    Idempotency -- Duplicate --> Log[Skip & Log]
    Store -- GET /events/processed --> API
```

---

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Messaging**: Apache Kafka (via KafkaJS)
- **Containerization**: Docker & Docker Compose
- **Testing**: Jest & Supertest

---

## 🏃 Setup & Installation

### Prerequisites
- Docker & Docker Compose installed.

### Step-by-Step Execution
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Susmitha-coder-hub/Microservice-with-Apache-Kafka.git
   cd Microservice-with-Apache-Kafka
   ```

2. **Environment Configuration**:
   The project uses environment variables. An example is provided in `.env.example`. For local Docker execution, configuration is handled via `docker-compose.yml`.

3. **Start the Services**:
   ```bash
   docker-compose up --build
   ```
   *Note: This command starts Zookeeper, Kafka, and the App Service. The app will wait for Kafka to be healthy before starting.*

---

## 📡 API Reference

### 1. Generate Event
**Endpoint**: `POST /events/generate`  
**Description**: Triggers a new user activity event.

**Request Body**:
```json
{
  "userId": "user_456",
  "eventType": "PRODUCT_VIEW",
  "payload": {
    "productId": "SKU-99",
    "page": "category_electronics"
  }
}
```

**Response (201 Created)**:
```json
{
  "message": "Event published successfully",
  "eventId": "550e8400-e29b-41d4-a716-446655440000"
}
```

### 2. List Processed Events
**Endpoint**: `GET /events/processed`  
**Description**: Retrieves all unique events currently stored in the consumer's memory.

**Response (200 OK)**:
```json
[
  {
    "eventId": "...",
    "userId": "user_456",
    "eventType": "PRODUCT_VIEW",
    "timestamp": "2024-02-14T12:00:00Z",
    "payload": { ... }
  }
]
```

---

## 🧪 Testing

### Unit Tests
Verify model validation and core logic.
```bash
npm test
```

### Integration Tests
Verify end-to-end API and Kafka interaction.
```bash
# Run tests inside the docker container
docker-compose exec app-service npm run test:integration
```

---

## 🔐 Design Decisions & Resiliency
- **Idempotency**: Ensures data consistency even if the producer or broker fails and retries.
- **Health Checks**: Implemented in `docker-compose.yml` to ensure services start in the correct order.
- **Graceful Error Handling**: The consumer handles malformed JSON without crashing, ensuring high uptime.
- **Schema Validation**: Strict typing for event types (`LOGIN`, `LOGOUT`, `PRODUCT_VIEW`).
