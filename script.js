const container = document.querySelector(".container");
const button = document.getElementById("click_btn");
const body = container.parentElement;
const h1 = body.firstElementChild;

let display = "flex-start";

function movedButton() {
  if (display === "flex-start") {
    display = "flex-end";
    container.style.justifyContent = display;
    button.style.backgroundColor = "#00ff00";
    body.style.backgroundColor = "Black";
    h1.style.color = "white";
  } else if (display === "flex-end") {
    display = "flex-start";
    container.style.justifyContent = display;
    button.style.backgroundColor = "#dbd3d3";
    body.style.backgroundColor = "gray";
    h1.style.color = "black";
  }
}
