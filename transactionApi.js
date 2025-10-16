const borrowBook = async (userId, bookId) => {
    const response = await fetch('http://localhost:3000/borrow', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, bookId }), 
    });

    if (!response.ok) {
        throw new Error('Failed to record borrow transaction.');
    }

    return response.json(); 
};
