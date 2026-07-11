const display = document.getElementById('display');

// Adds the clicked number or operator to the screen
function append(char) {
    display.value += char;
}

// Clears the entire screen (AC)
function clearDisplay() {
    display.value = '';
}

// Deletes the very last character on the screen (DE)
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculates the math equation (=)
function calculate() {
    try {
        // Evaluates the string as a mathematical expression
        display.value = eval(display.value);
    } catch (error) {
        // Displays 'Error' if the user inputs invalid math (e.g., '5*/2')
        display.value = 'Error';
        setTimeout(clearDisplay, 1500); // Clears the error after 1.5 seconds
    }
}