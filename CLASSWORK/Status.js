const prompt = require("prompt-sync")();

let person = prompt("Enter your name ?");
let age = prompt("How old are you ? ");


       function ageHelper(userAge){
     
if(userAge >= 3 && userAge <= 12){

       return  "Child";
       }

else if(userAge >= 13 && userAge <= 17){
       return "Teen";
       }
else if(userAge >= 18  ){
       return "Adult";
       }

}

console.log(person)
console.log(ageHelper(age));

