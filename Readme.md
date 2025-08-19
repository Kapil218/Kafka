Here’s a clean, beginner-friendly **README** for your Kafka + Node.js producer/consumer project:

---

# Kafka Node.js Producer & Consumer Demo

This project demonstrates a simple **Kafka setup** with **Node.js producer and consumer** using Docker Compose. It includes Zookeeper, Kafka broker, and two Node.js services for producing and consuming messages.

---

## 📂 Project Structure

```
.
├── Dockerfile          # Node.js Dockerfile for producer/consumer
├── docker-compose.yml  # Compose file for Kafka, Zookeeper, producer, consumer
├── package.json        # Node.js dependencies
├── server.js           # Producer API
└── consumer.js         # Consumer script
```

---

## 🛠 Prerequisites

* Docker >= 24
* Docker Compose >= 1.29
* Node.js >= 18 (optional, only if you want to run locally without Docker)

---

## 🚀 Running the Project

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

2. **Start all services using Docker Compose**

```bash
docker-compose up -d
```

* `-d` runs containers in the background.

3. **Check container status**

```bash
docker-compose ps
```

* Make sure all containers are **up**.
* Kafka should pass its **healthcheck**.

4. **View logs**

```bash
docker-compose logs -f
```

* This shows real-time logs for producer, consumer, Kafka, and Zookeeper.

5. **Access Producer API**

* By default, the producer runs on `http://localhost:3000`.
* Example: send a message to Kafka via HTTP request (adjust `server.js` routes):

```bash
curl -X POST http://localhost:3000/send -H "Content-Type: application/json" -d '{"message":"Hello Kafka"}'
```

6. **Check consumer**

* Consumer logs will automatically show the messages received from Kafka.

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

* **Automatic restart**: Producer and consumer use `restart: always` in Docker Compose.
* **Healthchecks**: Kafka service has a healthcheck; producer and consumer wait for Kafka to be healthy.
* **Persistence**: Add Docker volumes if you want Kafka/Zookeeper data to persist across restarts.

---

This README is enough to demonstrate the project to anyone, including testing the Kafka workflow with Node.js.

---

I can also make a **shorter, “demo-ready” README with screenshots/log commands** that you can show in a presentation or GitHub repo.

Do you want me to make that version too?
