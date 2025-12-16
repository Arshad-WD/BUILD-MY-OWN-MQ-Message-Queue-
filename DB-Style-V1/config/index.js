const MemoryQueue = require("../storage/memoryQueue");
const RedisQueue = require("../storage/redisQueue");
const PostgresQueue = require("../storage/postgresQueue");
const KafkaQueue = require("../storage/kafkaQueue");

const BACKEND = process.env.QUEUE_BACKEND || "memory";

function createQueue(initialMessages = []) {
  switch (BACKEND) {
    case "redis":
      return new RedisQueue({
        url: process.env.REDIS_URL || "redis://localhost:6379",
        initialMessages,
      });

    case "postgres":
      return new PostgresQueue({
        connectionString: process.env.DATABASE_URL,
        initialMessages,
      });

    case "kafka":
      return new KafkaQueue({
        brokers: process.env.KAFKA_BROKERS?.split(",") || ["localhost:9092"],
        topic: "jobs",
      });

    case "memory":
    default:
      return new MemoryQueue(initialMessages);
  }
}

module.exports = { createQueue };
