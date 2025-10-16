import React, { useState, useEffect } from 'react';

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/books') 
      .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setBooks(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching books:', err);
        setError("Failed to load books. Is the Express API running on port 3000?");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading books...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }
  
  return (
    <div>
      <h3>Available Books</h3>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <strong>{book.title}</strong> by {book.author || 'Unknown Author'} (ID: {book.id})
          </li>
        ))}
      </ul>
    </div>
  );
}


export default BookList