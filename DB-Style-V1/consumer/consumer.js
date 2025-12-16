class Consumer {
  constructor(broker) {
    this.broker = broker;
  }

  async process(shouldFail = false) {
    const message = this.broker.getMessage();
    if (!message) return false;

    console.log(`Processing ${message.id}`);

    await new Promise(res => setTimeout(res, 1000));

    if (shouldFail) {
      console.log(`Failed ${message.id}`);
      return true; // processed but failed
    }

    this.broker.ack(message.id);
    return true;
  }
}

module.exports = Consumer;
