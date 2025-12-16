const { Client }  = require("pg");


class PostgresQueue {
    constructor({ connectionString }){
        this.client = new Client({connectionString});
        this.client.connect();
    }

    async  push(message){
        await this.client.query(
            "INSERT INTO jobs(data, status) VALUES($1, 'pending')",
            [message]
        );
    }

    async peek(){
        const res = await this.client.query(
            "SELECT * FROM jobs WHERE status='pending' ORDER BY id LIMIT 1"
        );
        return res.rows[0]?.data || null;
    }

    async advance(){
        await this.client.query(
            "UPDATE jobs SET status='processing' WHERE id= (SELECT id FROM jobs WHERE status='pending' ORDER by id LIMIT 1)"
        );
    }

    async compact(){}

    async snapshot(){
        const res = await this.client.query(
            "SELECt data FROM jobs WHERE status='pending'"
        );
        return res.rows.map(r => r.data);
    }
}

module.exports = PostgresQueue;