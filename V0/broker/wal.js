const fs = require("fs");
//Persistance -  to avoid crashed

class WAL {
    constructor(file = "queue.log"){
        this.file = file;
    }

    write(state) {
        fs.writeFileSync(this.file,JSON.stringify(state,null, 2));
    }

    load() {
        if (!fs.existsSync(this.file)) {
        return { queue: [], inFlight: [] };
        }

        const raw = fs.readFileSync(this.file, "utf-8").trim();

        if (!raw) {
        return { queue: [], inFlight: [] };
        }

        try {
        return JSON.parse(raw);
        } catch (err) {
        console.error("WAL corrupted or incomplete. Starting fresh.");
        return { queue: [], inFlight: [] };
        }
    }
}

module.exports = WAL;