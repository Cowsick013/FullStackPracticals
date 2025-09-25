/* Accessing command line arguments using process.argv
using foreach method to iterate the command line arguments*/
/* note that the first two elements of this array are the node executable,
followed by the name of the invoked javascript  file.
this means that the actual application arguments begin at process.argv[2] */

process.argv.forEach(function(value,index,args){
    console.log('process.argv[' + index + ']=' + value);
});