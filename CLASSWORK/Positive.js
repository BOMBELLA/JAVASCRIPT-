const prompt = require("prompt-sync")();

let number = prompt("Enter a number : ")

if(number > 0 ) {

       console.log(number + "   " + "The number is a positive number");
}
else if(number < 0){ 
 
        console.log(number + "   " + "The number is a negative number");

}
else if(number == 0){
       console.log(number + "   " +  "The number is zero");
}

else{
console.log("Invalid number");
}
