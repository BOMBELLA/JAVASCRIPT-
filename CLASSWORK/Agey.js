// A TENARY OPERATOR

const prompt = require("prompt-sync")();

let age = prompt("How old are you ?");

(age < 12) ? console.log("I am a child") : console.log("I am an adult");
