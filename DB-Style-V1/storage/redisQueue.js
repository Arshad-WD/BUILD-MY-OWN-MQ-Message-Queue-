const Redis = require("ioredis");

class RedisQueue {
    constructor({ url }){
        this.redis = new Redis(url); 
        this.key = "queue:list";
    }

    async push(message){
        await this.redis.rpush(this.key, JSON.stringify(message));
    }

    async peek(){
        const message = await this.redis.lindex(this.key, 0);
        return message ? JSON.parse(message) : null;
    }

    async advance(){
        await this.redis.lpop(this.key);
    }
    
    async compact(){
        // We dont have to write the cleaning logic
        // redis will do it by themself
    }

    async snapshot(){
        const message = await this.redis.lrange(this.key, 0, -1); // This is return full data like array we have 0 to n here redis do like n + (value we gave | -1) , eg 5 + (-1) return 0 to 4 index
        return message.map(JSON.parse);
    }
}

module.exports = RedisQueue;

// This kinda use by 
//BullMQ,
//Celery,
// SideKiq