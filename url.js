const { URL } = require('url');

const myUrl  = new URL('https://example.com/page?name=tabbu');

console.log('Host:', myUrl.host);
console.log('Name:', myUrl.searchParams.get('name'));
