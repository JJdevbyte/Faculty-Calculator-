// --- The core logic is 100% the same ---
function calculate(n1, n2, operator) {
    const random = Math.random();
    let isFaulty = random < 0.1; // 10% chance
    let result;

    if (isFaulty) {
        console.log("--- Executing FAULTY Logic ---");
        switch (operator) {
            case '+': result = n1 - n2; break; 
            case '*': result = n1 + n2; break;
            case '-': result = n1 / n2; break;
            case '/': result = n1 ** n2; break;
            default: result = "Invalid Operator";
        }
    } else {
        console.log("--- Executing CORRECT Logic ---");
        switch (operator) {
            case '+': result = n1 + n2; break;
            case '*': result = n1 * n2; break;
            case '-': result = n1 - n2; break;
            case '/':
                if (n2 === 0) return { result: "Error: Cannot divide by zero", wasFaulty: false };
                result = n1 / n2;
                break;
            default: result = "Invalid Operator";
        }
    }
    return { result: result, wasFaulty: isFaulty };
}

// --- This is the new part for Node.js input ---
// We must import the 'readline' module
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Starting the Faulty Calculator (Node.js version)...");

// Getting input in Node.js is asynchronous (it uses callbacks)
rl.question("Enter first number: ", (num1) => {
  rl.question("Enter operator (+, -, *, /): ", (operator) => {
    rl.question("Enter second number: ", (num2) => {
      
      // Convert inputs to Numbers
      const n1 = Number(num1);
      const n2 = Number(num2);

      if (isNaN(n1) || isNaN(n2)) {
          console.log("Error: Please enter valid numbers.");
      } else {
          // Run the same calculate function
          const calculation = calculate(n1, n2, operator);

          // Print the result
          if (calculation.wasFaulty) {
              console.log(`(FAULTY) The result is: ${calculation.result}`);
          } else {
              console.log(`(Correct) The result is: ${calculation.result}`);
          }
      }
      
      // We're done, so close the readline interface
      rl.close();
    });
  });
});
