// interactive-calculator.js

// 1. Import the readline module to get user input
const readline = require('readline');

// 2. Configure the readline interface to read from the terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * A simple calculator function that performs addition, subtraction,
 * multiplication, and division.
 * (This function is the same as before)
 *
 * @param {number} num1 The first number.
 * @param {number} num2 The second number.
 * @param {string} operator The operation to perform ('+', '-', '*', '/').
 * @returns {number|string} The result of the calculation or an error message.
 */
function calculator(num1, num2, operator) {
  if (operator === '+') {
    return num1 + num2;
  } else if (operator === '-') {
    return num1 - num2;
  } else if (operator === '*') {
    return num1 * num2;
  } else if (operator === '/') {
    if (num2 === 0) {
      return "Error: Division by zero is not allowed.";
    } else {
      return num1 / num2;
    }
  } else {
    return "Error: Invalid operator. Please use '+', '-', '*', or '/'.";
  }
}

// 3. Ask the user for inputs one by one
rl.question('Enter the first number: ', (firstNumber) => {
  rl.question('Enter the second number: ', (secondNumber) => {
    rl.question('Enter the operator (+, -, *, /): ', (operator) => {
      // Convert the input strings to numbers
      const num1 = parseFloat(firstNumber);
      const num2 = parseFloat(secondNumber);

      // Check if the inputs are valid numbers
      if (isNaN(num1) || isNaN(num2)) {
        console.log('Invalid input. Please enter valid numbers.');
      } else {
        // Perform the calculation
        const result = calculator(num1, num2, operator);

        // Display the result
        console.log(`The result is: ${result}`);
      }

      // Close the readline interface, which ends the program
      rl.close();
    });
  });
});
