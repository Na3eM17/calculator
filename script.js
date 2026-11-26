const display = document.getElementById("display");
const equalButton = document.querySelector(".equl");
 
function appendToDisplay(value) {
  display.value += value;
}
 
function Clear() {
  display.value = "";
  display.classList.remove("result");
}
 
function calculate() {
  const expression = display.value;
 
  if (!expression.trim()) return;
 
  // Allow only calculator characters
  if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
    display.value = "Error";
    return;
  }
 
  display.value = "Loading...";
  display.classList.add("loading");
  equalButton.classList.add("pressed");
 
  setTimeout(() => {
    try {
      const result = Function('"use strict"; return (' + expression + ')')();
 
      if (!Number.isFinite(result)) {
        display.value = "Error";
      } else {
        display.value = Number(result.toFixed(10)).toString();
      }
    } catch {
      display.value = "Error";
    }
 
    display.classList.remove("loading");
    display.classList.remove("result");
 
    void display.offsetWidth;
    display.classList.add("result");
    equalButton.classList.remove("pressed");
 
  }, 500);
}
 
// Button press animation
document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.add("pressed");
 
    setTimeout(() => {
      button.classList.remove("pressed");
    }, 150);
  });
});