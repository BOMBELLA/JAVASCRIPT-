const prompt = require("prompt-sync")();

let age = prompt("How old are you ?")

if(age > 0 && age <= 12) {

       console.log("I am a child");

}else if(age < 18){

console.log("Teenager")

}else if(age => 18){

console.log("Adult")

}else{
console.log("invalid age")
}

