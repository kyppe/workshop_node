const express = require('express');
const app = express();

const equipes = require('./equipes.json');
const mongoDb = require('./db');
mongoDb();
const PORT = 6000;
app.listen(PORT, () => {
  console.log("Server running on port ${PORT}");
});
app.use(express.json());

app.get('/equipes', (req, res) => {
  res.status(200).json(equipes);
});
app.get('/equipes/:id', (req, res) => {
   let x = equipes.find(equipe => equipe.id == req.params.id)
  res.status(200).json(x);
});
app.post('/equipes', (req, res) => {
    equipes.push(req.body);
    res.status(200).json(equipes);
});
app.put('/equipes/:id', (req, res) => {
    let index = equipes.findIndex(equipe => equipe.id == req.params.id)
    equipes[index] = req.body;
    res.status(200).json(equipes);
});
app.delete('/equipes/:id', (req, res) => {
    let index = equipes.findIndex(equipe => equipe.id == req.params.id)
    equipes.splice(index, 1);
    res.status(200).json(equipes);
});