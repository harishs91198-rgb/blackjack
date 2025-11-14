

let count = 0;
function increment() {
    count = count + 1;
    console.log(count);
    document.getElementById("count-el").innerText = count;
}



function save() {
    let countStr = count + "  - "
    console.log(count);
    document.getElementById("save-el").textContent += countStr;
    count = 0;
    document.getElementById("count-el").innerText = count;


}


let num1 = 8
let num2 = 2


// let totalValue = document.getElementById("sum-el").innerText;
function addValue() {
    let finalValue = num1 + num2
    console.log(finalValue)
    document.getElementById("sum-el").innerText = "Sum: " + finalValue;
}
// subtractValue
function subtractValue() {
    let finalValue = num1 - num2
    console.log(finalValue)
    document.getElementById("sum-el").innerText = "Sum: " + finalValue;
}
// divideValue
function divideValue() {
    let finalValue = num1 / num2
    console.log(finalValue)
    document.getElementById("sum-el").innerText = "Sum: " + finalValue;
}
// multiValue
function multiValue() {
    let finalValue = num1 * num2
    console.log(finalValue)
    document.getElementById("sum-el").innerText = "Sum: " + finalValue;
}

let firstCard = 2;
let secondCard = 8;
let sum = firstCard + secondCard
console.log(sum);

let age = 105;
if (age < 100){
console.log('Not elegible')
} else if(age === 100) {
    console.log("Here is your birthday card from the King!")
} else {
    console.log("Not elegible, you have already gotten one")
}

