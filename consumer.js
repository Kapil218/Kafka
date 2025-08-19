import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "consumer-app",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"]
});

const consumer = kafka.consumer({ groupId: "test-group" });

async function runConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "test-topic", fromBeginning: true });

  console.log("✅ Kafka Consumer connected");

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`📥 Received [${topic}]: ${message.value.toString()}`);
    }
  });
}

runConsumer().catch(console.error);
