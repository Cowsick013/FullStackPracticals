console.log("start");

setTimeout(function(){
    console.log("Executed after 2 secs");
}, 2000);

console.log("End");

console.log('print name');
function greet(name){
    console.log("My name is " +name);
}
setTimeout(greet,3000,"neha");

console.log("set interval");
setInterval(function() {
    console.log("This prints every 2 secs");

},2000);
console.log("interval function ends");

function display(name){
    console.log(name);
}
setInterval(display, 4000 ,"neha");