const fs = require('fs');
const express = require('express');
const app = express();


app.get('/user/:uid', function(req,res){
    console.log(req.params.uid);
    res.end('seeking user details');
})


app.listen(8080, () => {
    console.log('Server started on port 8080');
});