const { Kafka }  = require("kafkajs")

class KafkaQueue {
    constructor({ broker, topic }) {
        this.kafka = new Kafka({ broker });
        this.topic = topic;
        this.consumer = this.kafka.consumer({ groupId: "mq-group" } ); 
    }

    async push(){
        const producer = this.kafka.producer();
        await producer.connect();
        await producer.send({
            topic: this.topic,
            messages: [{ value: JSON.stringify(messages)}],
        });
        await producer.disconnect();
    }

    async peek(){
        // Kafka doesn't support peek | We can see the topics using command line or by using processing framework
        return null;
    }

    async advance(){
        //Offset commit handles this
    }

    async compact(){}

    async snapshot(){
        return [];
    }
}

module.exports = KafkaQueue;