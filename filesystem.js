console.log('currently executing file is' + __filename);
console.log('it is located in ' + __dirname);
console.log('current working directory is in ' + Process.cwd());
try{
    process.chdir('/');
}
catch (error){
    console.error('chdir:' + error.message);
}
console.log('current working directory is now' + process.cwd());