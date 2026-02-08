let currentInput = "";
let currentOperation = "";
let operationSymbol = "";
let previousInput = "";

function appendNumber(number) {
    if (number === "." && currentInput.includes(".")) return;

    if (currentInput === "-" && number === ".") {
        currentInput = "-0.";
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else if ((currentInput === "" || currentInput === "0") && number === ".") {
        currentInput = "0.";
    } else {
        currentInput += number;
    }

    document.getElementById("calc-display").value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
    if (operation === "-" && currentInput === "" && previousInput === "") {
        currentInput = "-";
        document.getElementById("calc-display").value = currentInput;
        return;
    }

    if (currentInput === "" || currentInput === "-") return;

    if (previousInput !== "") {
        calculate();
    }

    currentOperation = operation;
    previousInput = currentInput;
    currentInput = "";

    document.getElementById("calc-display").value = `${previousInput} ${currentOperation}`;
}


function calculate() {
    if (previousInput === "" || currentInput === "") return;
    let result;
    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);

    switch (currentOperation) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "×":
            result = prev * current;
            break;
        case "÷":
            if (current === 0) {
                result = "Error";
                previousInput = "";
                currentOperation = "";
                document.getElementById("calc-display").value = "Error";
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    currentInput = result.toString();
    currentOperation = "";
    previousInput = "";
    document.getElementById("calc-display").value = currentInput;
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    currentOperation = "";
    document.getElementById("calc-display").value = "";
}

for (let i = 0; i <= 9; i++) {
    document.getElementById(`${i}`).addEventListener("click", (e) => {
        appendNumber(`${i}`);
    });
}

document.getElementById("point").addEventListener("click", (e) => {
    appendNumber(".");
});

document.getElementById("addition").addEventListener("click", (e) => {
    appendOperation("+");
});

document.getElementById("subtraction").addEventListener("click", (e) => {
    appendOperation("-");
});
document.getElementById("multiplication").addEventListener("click", (e) => {
    appendOperation("×");
});
document.getElementById("division").addEventListener("click", (e) => {
    appendOperation("÷");
});

document.getElementById("equal").addEventListener("click", (e) => {
    calculate();
});

document.getElementById("calc-clear").addEventListener("click", (e) => {
    clearDisplay();
});
