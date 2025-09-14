let string = "";
let buttons = document.querySelectorAll(".button");
let input = document.querySelector(".input");

Array.from(buttons).forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerHTML;

    if (value == "=") {
      try {
        string = eval(string);
        input.value = string;
      } catch {
        input.value = "Error";
      }
    } else if (value == "C") {
      string = "";
      input.value = string;
    } else {
      string = string + value;
      input.value = string;
    }
  });
});
ex;
