const path = require('path');

const filePath = 'folder/file.txt';

const fullPath = path.join(__dirname, filePath);

console.log('Full path:', fullPath);