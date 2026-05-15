const prompt = require("prompt-sync")();

let number = prompt("Enter a number ?")

if(number % 2 == 0 ) {

       console.log(number + "   " + "The number is an even number");
}
else if(number % 2!=0){
 
        console.log(number + "   " + "The number is an odd number");

}
else
console.log("Invalid number");
