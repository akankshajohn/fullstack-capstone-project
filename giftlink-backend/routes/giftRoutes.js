// Assuming you have imported your connectToDatabase function here
// const connectToDatabase = require('./db'); 
const express = require('express');
const router = express.Router();

// Helper to connect to the database (Assuming you have this function)
async function connectToDatabase() {
    // This is a placeholder for the actual function imported from db.js
    // For this code to work, you MUST import the actual function.
    return require('./db')(); 
}

// GET all gifts
router.get('/', async (req, res) => {
    try {
        // Task 1: Connect to MongoDB and store connection to db constant
        const db = await connectToDatabase();

        // Task 2: use the collection() method to retrieve the gift collection
        const collection = db.collection("gifts");

        // Task 3: Fetch all gifts using the collection.find method. Chain with toArray method to convert to JSON array
        const gifts = await collection.find({}).toArray();

        // Task 4: return the gifts using the res.json method
        res.json(gifts);
    } catch (e) {
        console.error('Error fetching gifts:', e);
        res.status(500).send('Error fetching gifts');
    }
});

// GET a single gift by ID
router.get('/:id', async (req, res) => {
    try {
        // Task 1: Connect to MongoDB and store connection to db constant
        const db = await connectToDatabase();

        // Task 2: use the collection() method to retrieve the gift collection
        const collection = db.collection("gifts");

        const id = req.params.id;
        
        // MongoDB uses a special type for Object IDs, so we need to convert the string ID
        const { ObjectId } = require('mongodb'); // Requires importing ObjectId at the top of your file

        // Task 3: Find a specific gift by ID using the collection.findOne method and store in constant called gift
        const gift = await collection.findOne({ _id: new ObjectId(id) });

        if (!gift) {
            return res.status(404).send('Gift not found');
        }

        res.json(gift);
    } catch (e) {
        console.error('Error fetching gift:', e);
        // This catch block will also handle potential invalid ID format errors (e.g., if ObjectId fails)
        res.status(500).send('Error fetching gift');
    }
});



// Add a new gift
router.post('/', async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("gifts");
        
        // Use insertOne and store the result
        const result = await collection.insertOne(req.body);

        // Access the inserted document from the result object
        res.status(201).json(result.insertedId ? { ...req.body, _id: result.insertedId } : result.ops[0]);
    } catch (e) {
        next(e);
    }
});

module.exports = router;