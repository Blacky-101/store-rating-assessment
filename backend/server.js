const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let stores = [
  { id: 1, name: "Store A", ratings: [] },
  { id: 2, name: "Store B", ratings: [] }
];

app.get('/stores', (req, res) => {
  const result = stores.map(s => ({
    id: s.id,
    name: s.name,
    avgRating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b,0) / s.ratings.length).toFixed(1) : "No ratings yet"
  }));
  res.json(result);
});

app.post('/stores/:id/rate', (req, res) => {
  const store = stores.find(s => s.id == req.params.id);
  if(store) {
    store.ratings.push(req.body.rating);
    res.json({ message: "Rating added" });
  } else {
    res.status(404).json({ error: "Store not found" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
