const crypto = require("crypto");

class Producer {
  constructor(broker) {
    this.broker = broker;
  }

  send(payload) {
    const message = {
      id: crypto.randomUUID(),
      payload,
      retries: 0,
      status: "pending",
      createdAt: Date.now(),
    };

    this.broker.publish(message);
  }
}

module.exports = Producer;
