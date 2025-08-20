const fs = require('fs');

fs.writeFileSync('message.txt', 'This is a simple file.');

const data = fs.readFileSync('message.txt', 'utf8');
console.log(data);``