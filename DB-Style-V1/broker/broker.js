const { createQueue } = require("../config/index");

//WAL will be manage by Broker not the Queue , Reason: queue just the container for storing the messages, the deleting or dequeue part will be done by the broker
const WAL = require("./wal")
const DeadLetterQueue = require("./dlq");

class Broker {
    constructor(){
        this.wal = new WAL();
        const recovered = this.wal.load();
        // Fistly we declare recovered  then use after in queue and flight
        this.queue = createQueue(recovered.queue);
        this.inFlight = new Map(
            recovered.inFlight.map(m => [m.id,m])
        ); //MessageId -> message
        
        this.dlq = new DeadLetterQueue();
        this.timers = new Map();

        this.visibilityTimeout = 3000;
        this.maxRetries = 3;

        for(const msg of this.inFlight.values()){
            this._armVisibilityTimeout(msg.id);
        }
    }

    publish(message) {
        this.queue.push(message);
        this.persist();
    }
    getMessage(){
        const message = this.queue.peek();
        if(!message) return null;
        
        this.queue.advance();
        message.status = "processing";
        this.inFlight.set(message.id, message);

        //Visibility timeout
        this._armVisibilityTimeout(message.id);
        this.persist();

        return message;
    }

    _armVisibilityTimeout(messageId) {
        const timer = setTimeout(() => {
        if (this.inFlight.has(messageId)) {
            this.retry(messageId);
         }
        }, this.visibilityTimeout);
        
        this.timers.set(messageId, timer);
    }

    ack(messageId) {
        if (!this.inFlight.has(messageId)) return;

        clearTimeout(this.timers.get(messageId));
        this.timers.delete(messageId);

        this.inFlight.delete(messageId);
        this.persist();

        console.log(`ACK ${messageId}`);
    }
        
    retry(messageId){
        const message = this.inFlight.get(messageId);
        if(!message) return;

        clearTimeout(this.timers.get(messageId));
        this.timers.delete(messageId);

        this.inFlight.delete(messageId);
        message.retries++;

        if(message.retries > this.maxRetries){
            this.dlq.add(message);
        }else{
            message.status = "pending";
            this.queue.push(message);
            console.log(`Retry ${message.id} (${message.retries})`);
    }
    this.persist();
}
    
persist() {
    this.queue.compact();
    this.wal.write({
        queue: this.queue.snapshot(),
        inFlight: Array.from(this.inFlight.values()),
        });
    }
}

module.exports = Broker;