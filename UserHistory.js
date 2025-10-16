import React, { useState, useEffect } from 'react';

function UserHistory({ userId }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const url = `http://localhost:3000/users/${userId}/history`;
    
    fetch(url)
      .then(response => response.json())
      .then(data => setHistory(data))
      .catch(error => console.error(`Error fetching history for user ${userId}:`, error));
  }, [userId]); 

  return (
    <div>
      <h3>Borrowing History for User {userId}</h3>
      {history.length > 0 ? (
        <ul>
          {history.map((item, index) => (
            <li key={index}>{item.type} of Book {item.bookId} on {item.date}</li>
          ))}
        </ul>
      ) : <p>No history found.</p>}
    </div>
  );
}