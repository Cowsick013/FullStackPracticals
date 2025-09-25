const fs = require('fs');
const express = require('express');
const app = express();



app.get('/user',function(req,res){
    console.log(req.query.name);
    res.end(req.query.name);
})

app.listen(8080, () => {
    console.log('Server started on port 8080');
});