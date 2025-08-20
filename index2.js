const express = require('express');

const app = express();

const path= require('path');

const userf=require('./username.js');
userf("Tabbu","Inamdar");

const calculator=require('./calculator.js');
calculator.addition(4,7);
calculator.subtraction(9,7);

const port=3000;
app.listen(port,()=>
{
    console.log("server is running");
});