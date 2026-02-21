
let display = document.getElementById("display");

let numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        display.value += button.innerText;
    });
});


let operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        display.value += button.innerText;
    });
});

let equalButton = document.querySelector(".equal");

equalButton.addEventListener("click", function () {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = "Error";
    }
});

let clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", function () {
    display.value = "";
});

let dotButton = document.querySelector(".fullstop");

dotButton.addEventListener("click", function () {
    display.value += ".";
});
