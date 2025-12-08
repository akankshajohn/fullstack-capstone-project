// db.js
require('dotenv').config();
const { MongoClient } = require('mongodb'); // Use object destructuring for better clarity

// MongoDB connection URL with authentication options
let url = `${process.env.MONGO_URL}`;

let dbInstance = null;
const dbName = "giftDB"; // Consistent naming convention

async function connectToDatabase() {
    // Check if the connection already exists (Task 3: Return database instance early if available)
    if (dbInstance) {
        console.log("Using existing database instance.");
        return dbInstance;
    }

    const client = new MongoClient(url);

    try {
        // Task 1: Connect to MongoDB
        await client.connect();
        console.log("Task 1: Successfully connected to MongoDB server.");

        // Task 2: Connect to database giftDB and store in variable dbInstance
        dbInstance = client.db(dbName);
        console.log(`Task 2: Connected to database '${dbName}'.`);

        // Task 3: Return the database instance
        return dbInstance;

    } catch (error) {
        console.error("Connection to MongoDB failed:", error);
        
        // Ensure the client connection is closed if an error occurred during connection attempt
        // Note: client.close() is typically run only if client.connect() succeeds, 
        // but for robustness in a failing scenario, it's safer to ensure closure if possible.
        // However, in a module meant to maintain a connection, it's often omitted here.

        // Re-throw the error for the caller to handle
        throw error;
    }
}

module.exports = connectToDatabase;