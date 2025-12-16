const Broker = require("./broker/broker");
const Producer = require("./producer/producer");
const Consumer = require("./consumer/consumer");

const broker = new Broker()

const producer = new Producer(broker);
const consumers = [
    new Consumer(broker),
    new Consumer(broker),
    new Consumer(broker),
];

for(let i =1; i<=consumers.length;i++){
    producer.send({task: `job-${i}`});
}

/*
v0
// producer.send({ task: "send email", to: "user@gmail.com" });
// producer.send({ task: "generate invoice", orderId: 42 });


V1
// producer.send({ task: "send email" });

*/


(async ()=> {
    await Promise.all(
        consumers.map(c => c.process())
    );
})();
