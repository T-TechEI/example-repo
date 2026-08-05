
// Prompt user to enter a number of atleast 3 digits
let myNumber = prompt("Enter a number of atleast 3 digits: ");
const myArray = myNumber.split("");

const secondIndex = 1;
const lastIndex = myArray.length-1;
let result = [];

for (let i=0; i < myArray.length; i++) {
    if (i==secondIndex){
        result[lastIndex] = myArray[secondIndex];
    } else if (i==lastIndex){
        result[secondIndex] = myArray[lastIndex];
    } else {
        result[i] = myArray[i];
    }
}

let myNewNumber = result.join("");
alert(myNewNumber);


