class DeadLetterQueue {
    constructor(){
        this.messages = [];
    }

    add(message){
        message.status = "dead";
        this.messages.push(message);
        console.log(`DLQ: ${message.id}`);
    }

    list(){
        return this.messages;
    }
}

module.exports = DeadLetterQueue;