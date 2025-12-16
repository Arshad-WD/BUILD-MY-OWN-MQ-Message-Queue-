class Consumer {
  constructor(broker) {
    this.broker = broker;
  }

  async process(shouldFail = false) {
    const message = this.broker.getMessage();
    if (!message) {
      console.log("📭 No messages");
      return;
    }

    console.log(`Processing ${message.id}`);

    await new Promise(res => setTimeout(res, 1000));

    if (shouldFail) {
      console.log(`Failed ${message.id}`);
      return;
    }

    this.broker.ack(message.id);
  }
}

module.exports = Consumer;
