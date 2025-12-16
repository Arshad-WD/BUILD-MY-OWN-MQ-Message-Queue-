// In Memory Queue - Not using TCP/HTTP based queue for now this is just Learning

class Queue {
    constructor(messages = []){
        this.messages = messages;
        this.head = 0;

    }
    // Put Message in Message Queue
    push(message){
        this.messages.push(message);
    }

    peek(){
        if(this.head >= this.messages.length) return null;
        return this.messages[this.head];
    }

    advance() {
        this.head++;
    }

    compact(){
        //Memory Cleaning 
        if(this.head > 1000) {
            const remaining = this.messages.slice(this.head);
            this.messages = remaining;
            this.head =0;
        }
    } 
    
    snapshot(){
        return this.messages.slice(this.head);
    }
}
module.exports = Queue;
