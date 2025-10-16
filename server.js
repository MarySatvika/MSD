const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); 

app.use('/', require('./routes/books'));
app.use('/users', require('./routes/users')); 
app.use('/', require('./routes/transactions'));

app.listen(port, () => {
    console.log(`Library API listening at http://localhost:${port}`);
});