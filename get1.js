const fs = require('fs');
const express = require('express');
const app = express();

app.get('/', function(req, res) {
    console.log(req.url);
    console.log(req.headers['user-agent']);
    res.end('From Express');
});

app.listen(8080, () => {
    console.log('Server started on port 8080');
});
