import React, { useState, useEffect } from 'react';

function App() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/stores')
      .then(res => res.json())
      .then(data => setStores(data));
  }, []);

  const rateStore = (id, rating) => {
    fetch(`http://localhost:5000/stores/${id}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating })
    }).then(() => {
      alert("Rating submitted!");
    });
  };

  return (
    <div>
      <h1>Store Ratings</h1>
      {stores.map(store => (
        <div key={store.id}>
          <h2>{store.name}</h2>
          <p>Average Rating: {store.avgRating}</p>
          {[1,2,3,4,5].map(num => (
            <button key={num} onClick={() => rateStore(store.id, num)}>{num}</button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default App;
