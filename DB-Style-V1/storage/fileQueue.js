const fs = require("fs");

class FileQueue {
    constructor(file = "queue.log"){
        this.file = file;
        if(!fs.existsSync(file)) fs.writeFileSync(file, "");
        this.head = 0;
    }

    push(message){
        fs.appendFileSync(this.file, JSON.stringify(message) + "\n");
    }

    peek(){
        const lines = fs.readFileSync(this.file, "utf-8").split("\n");
        if(this.head >= lines.length) return null;
        return JSON.stringify(lines[this.head]);
    }
    advance(){
        this.head++;
    }

    compact(){
        const lines = fs.readFileSync(this.file, "utf-8").split("\n");
        fs.writeFileSync(
            this.file,
            lines.slice(this.head).join("\n")
        );
        this.head = 0;
    }

    snapshot(){
        const lines = fs.readFileSync(this.file, "utf-8").split("\n");
        return lines.slice(this.head).filter(Boolean).map(JSON.parse);
    }
}

module.exports = FileQueue;