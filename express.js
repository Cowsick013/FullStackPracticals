const express = require('express')
const app = express()
 
app.get('/',(req,res) => {
    res.send('home page')
})
app.get('/about',(req,res) => {
    res.send('About page')
})
app.get('/contact',(req,res) => {
    res.send('contact page')
})

app.listen(3000,() => {
    console.log(`Example app listening on port 3000`)
    console.log("http://localhost:3000")
})