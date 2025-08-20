const express = require('express');
const app = express();

const pingRoutes = require('./routes');

app.use('/',pingRoutes);

const PORT = 3000;
app.listen(PORT,() => {
    console.log(`Server is running at http://localhost:${PORT}`);
});