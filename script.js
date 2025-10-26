let display = document.getElementById("display");

// Add value to display
function appendValue(value) {
  display.value += value;
}

// Clear the entire display
function clearDisplay() {
  display.value = "";
}

// Remove last entered character
function backspace() {
  display.value = display.value.slice(0, -1);
}

// calculation
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

// Square 
function square() {
  display.value = Math.pow(display.value, 2);
}

// Cube 
function cube() {
  display.value = Math.pow(display.value, 3);
}
