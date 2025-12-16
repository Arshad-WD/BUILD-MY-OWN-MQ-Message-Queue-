const Broker = require("./broker/broker");
const Producer = require("./producer/producer");
const Consumer = require("./consumer/consumer");

const broker = new Broker();
const producer = new Producer(broker);

// Worker pool
const WORKER_COUNT = 3;
const consumers = Array.from({ length: WORKER_COUNT }, () => new Consumer(broker));

// Produce jobs
const JOB_COUNT = 6;
console.log(`\n📤 Producing ${JOB_COUNT} jobs\n`);

for (let i = 1; i <= JOB_COUNT; i++) {
  producer.send({ task: `job-${i}` });
}

// Worker loop (realistic)
async function startWorker(id, consumer) {
  console.log(`Worker-${id} started`);

  while (true) {
    const processed = await consumer.process(
      Math.random() < 0.3 // 30% failure simulation
    );

    if (!processed) {
      console.log(`Worker-${id} idle (no messages)`);
      break;
    }
  }

  console.log(`Worker-${id} stopped`);
}

// Start all workers
(async () => {
  console.log("\n Starting workers\n");

  await Promise.all(
    consumers.map((consumer, index) =>
      startWorker(index + 1, consumer)
    )
  );

  console.log("\n All workers finished\n");
})();
