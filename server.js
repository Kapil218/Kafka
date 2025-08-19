import express from "express";
import { Kafka } from "kafkajs";

const app = express();
app.use(express.json());

const kafka = new Kafka({
  clientId: "producer-app",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"]
});

const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
  console.log("✅ Kafka Producer connected");
}
connectProducer();

app.post("/send", async (req, res) => {
  const { message } = req.body;

  await producer.send({
    topic: "test-topic",
    messages: [{ value: message }]
  });

  console.log("📤 Sent:", message);
  res.json({ status: "queued", message });
});

app.listen(3000, () => console.log("🚀 Producer API running on port 3000"));
