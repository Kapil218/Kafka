Here’s a polished and beginner-friendly version of your README, combining the instructions, Docker image usage, and project explanation clearly:

---

# Kafka Node.js Producer & Consumer Demo

This project demonstrates a simple **Kafka setup** with **Node.js producer and consumer** using Docker Compose. It includes:

* **Zookeeper**
* **Kafka broker**
* **Node.js producer and consumer services**

You can run the full system using **prebuilt Docker images**, no local Node.js project files are required.

---

## 📂 Project Structure

If building locally, your project might look like this:

```
.
├── Dockerfile          # Node.js Dockerfile for producer/consumer
├── docker-compose.yml  # Compose file for Kafka, Zookeeper, producer, consumer
├── package.json        # Node.js dependencies
├── server.js           # Producer API
└── consumer.js         # Consumer script
```

When using prebuilt images, local Node.js files are optional.

---

## 🚀 Running the Project

1. **Clone the repository (if you have it locally)**

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

2. **Start all services using Docker Compose**

```bash
docker-compose up -d
```

* `-d` runs containers in the background.
* If using prebuilt images, make sure the `docker-compose.yml` points to your Docker Hub images for `producer` and `consumer`.

3. **Check container status**

```bash
docker-compose ps
```

* Ensure all containers are **up and healthy**.
* Kafka should pass its **healthcheck**.

4. **View real-time logs**

```bash
docker-compose logs -f
```

* This will show logs for **producer**, **consumer**, **Kafka**, and **Zookeeper**.

5. **Access Producer API**

* By default, the producer runs on `http://localhost:3000`.
* Example: send a message to Kafka:

```bash
curl -X POST http://localhost:3000/send \
-H "Content-Type: application/json" \
-d '{"message":"Hello Kafka"}'
```

6. **Check Consumer Logs**

* The consumer automatically prints messages it receives from Kafka.

---

## 🔧 Stopping and Cleaning Up

Stop all containers:

```bash
docker-compose down
```

Optional: remove volumes (data will be lost):

```bash
docker-compose down -v
```

---

## ⚡ Notes

* **Prebuilt Docker Images**:

  * `producer` and `consumer` can be stored in Docker Hub and reused.
  * No local Node.js project files are required if using images.

* **Automatic restart**: `restart: always` ensures services stay up.

* **Healthchecks**: Kafka service includes a healthcheck, and producer/consumer wait for Kafka to be ready.

* **Persistence**: Add Docker volumes if you want Kafka/Zookeeper data to persist across restarts.

---

## 🐳 Sample `docker-compose.yml` Using Images

```yaml
version: "3.9"

services:
  zookeeper:
    image: confluentinc/cp-zookeeper:7.5.0
    container_name: zookeeper
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"

  kafka:
    image: confluentinc/cp-kafka:7.5.0
    container_name: kafka
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka:9092,PLAINTEXT_HOST://localhost:29092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,PLAINTEXT_HOST:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: PLAINTEXT
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1
    healthcheck:
      test: ["CMD", "bash", "-c", "echo > /dev/tcp/localhost/9092"]
      interval: 10s
      timeout: 10s
      retries: 10

  producer:
    image: <dockerhub-username>/producer:latest
    container_name: producer
    ports:
      - "3000:3000"
    depends_on:
      kafka:
        condition: service_healthy
    environment:
      - KAFKA_BROKER=kafka:9092
    restart: always

  consumer:
    image: <dockerhub-username>/consumer:latest
    container_name: consumer
    depends_on:
      kafka:
        condition: service_healthy
    environment:
      - KAFKA_BROKER=kafka:9092
    restart: always
```

---

This README is now **complete, clear, and beginner-friendly**, showing how to run the full project **locally or entirely with Docker images**.

