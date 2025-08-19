// connect.js
const { Client } = require('pg');

async function getClient() {
    const client = new Client({
        host: "localhost",
        user: "postgres",
        port: 5432,
        password: "Shaizan@123",
        database: "Practice"
    });

    await client.connect();
    console.log("Database Connected");
    return client;
}

// Export as an object if you want to destructure later
module.exports = { getClient };

// OR if you want to export directly without destructuring:
// module.exports = getClient;
