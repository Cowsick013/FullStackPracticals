function divideNumbers(a,b){
    try{
        if(typeof a !=='number' || typeof b !=='nnumber'){
            throw new Error('Invalid input: Both inputs must be numbers');
        }
        if(b===0){
            throw new Error('Division by zero is not allowed');
        }
        let result=a/b;
        console.log(`Result:${result}`);
    }
    catch (error){
        console.error("Error occured:", error.message);
    }
     finally{
        console.log("Execution of divideNumbers() is complete.\n")
    }
}


divideNumbers(10,2);
divideNumbers(10,0);
