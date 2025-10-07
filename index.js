const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const app = express();
const cors = require('cors'); 

const uri = 'mongodb://localhost:27017';
const dbName = 'foot';
let db;
let equipesCollection;

const connectDb = async () => {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    console.log('Connected to MongoDB');
    db = client.db(dbName);
    equipesCollection = db.collection('equipes');
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
};
app.use(cors());
app.use(express.json());

app.get('/equipes', async (req, res) => {
  try {
    console.log("Fetching equipes...");
    const equipes = await equipesCollection.find().toArray();
    console.log('Equipes fetched:', equipes);
    res.status(200).json(equipes);
  } catch (err) {
    console.error('Error fetching equipes:', err);
    res.status(500).json({ message: 'Error fetching equipes', error: err.message });
  }
});

// GET single equipe by ID
app.get('/equipes/:id', async (req, res) => {
  try {
    const equipe = await equipesCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!equipe) {
      return res.status(404).json({ message: 'Equipe not found' });
    }
    res.status(200).json(equipe);
  } catch (err) {
    console.error('Error fetching equipe:', err);
    res.status(500).json({ message: 'Error fetching equipe', error: err.message });
  }
});

app.post('/equipes', async (req, res) => {
  try {
    console.log("test")
    const result = await equipesCollection.insertOne(req.body);
    const newEquipe = await equipesCollection.findOne({ _id: result.insertedId });
    res.status(201).json(newEquipe);
  } catch (err) {
    console.error('Error creating equipe:', err);
    res.status(500).json({ message: 'Error creating equipe', error: err.message });
  }
});

app.put('/equipes/:id', async (req, res) => {
  try {
    const result = await equipesCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Equipe not found' });
    }
    res.status(200).json({ message: 'Equipe updated successfully' });
  } catch (err) {
    console.error('Error updating equipe:', err);
    res.status(500).json({ message: 'Error updating equipe', error: err.message });
  }
});

app.delete('/equipes/:id', async (req, res) => {
  try {
    const result = await equipesCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Equipe not found' });
    }
    res.status(200).json({ message: 'Equipe deleted successfully' });
  } catch (err) {
    console.error('Error deleting equipe:', err);
    res.status(500).json({ message: 'Error deleting equipe', error: err.message });
  }
});

const PORT = 3000;
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});