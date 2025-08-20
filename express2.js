const express = require('express')
const app = express()
 
app.get('/greet',(req,res) => {
    const name = req.query.name || 'Guest';
    res.send(`Hello, ${name}`);
})
app.listen(3000, () => {
    console.log("app is litening on port: ",3000);
    console.log("http://localhost:3000");
})