let input = document.querySelector(".input");
let buttons = document.querySelectorAll(".button");

let expression = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.innerText;

    if (value === "C") {
      expression = "";
      input.value = "";
    } else if (value === "CE") {
      expression = expression.slice(0, -1);
      input.value = expression;
    } else if (value === "=") {
      try {
        expression = eval(expression).toString();
        input.value = expression;
      } catch {
        input.value = "Error";
        expression = "";
      }
    } else {
      expression += value;
      input.value = expression;
    }
  });
});
