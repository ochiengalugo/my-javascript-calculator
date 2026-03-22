// Import readline for CLI interaction
const readline = require("readline");

// Calculator Engine
class Calculator {
    constructor() {
        this.history = [];
    }

    calculate(a, operator, b) {
        let result;

        switch (operator) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                if (b === 0) {
                    console.log("sCannot divide by zero");
                    return null;
                }
                result = a / b;
                break;
            default:
                console.log("Invalid operator");
                return null;
        }

        const record = `${a} ${operator} ${b} = ${result}`;
        this.history.push(record);
        return result;
    }

    showHistory() {
        if (this.history.length === 0) {
            console.log("📭 No history yet");
            return;
        }

        console.log("\n Calculation History:");
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }

    clearHistory() {
        this.history = [];
        console.log("🗑️ History cleared");
    }
}

// Setup CLI
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const calc = new Calculator();

console.log("🧮 CLI Calculator");
console.log("Enter: number operator number (e.g. 5 + 3)");
console.log("Commands: history | clear | exit\n");

function promptUser() {
    rl.question("Enter calculation: ", (input) => {

        const trimmed = input.trim();

        // Commands
        if (trimmed.toLowerCase() === "exit") {
            console.log("Goodbye!");
            rl.close();
            return;
        }

        if (trimmed.toLowerCase() === "history") {
            calc.showHistory();
            return promptUser();
        }

        if (trimmed.toLowerCase() === "clear") {
            calc.clearHistory();
            return promptUser();
        }

        // Parse input (e.g. "5 + 3")
        const parts = trimmed.split(" ");

        if (parts.length !== 3) {
            console.log("Invalid format. Use: 5 + 3");
            return promptUser();
        }

        const a = parseFloat(parts[0]);
        const operator = parts[1];
        const b = parseFloat(parts[2]);

        if (isNaN(a) || isNaN(b)) {
            console.log("Invalid numbers");
            return promptUser();
        }

        const result = calc.calculate(a, operator, b);

        if (result !== null) {
            console.log(` Result: ${result}`);
        }

        promptUser();
    });
}

// Start the app
promptUser();

