const container = document.querySelector(".container");
const button = document.getElementById("click_btn");
const body = container.parentElement;
const h1 = body.firstElementChild;
/*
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

*/

function movedButton() {
  // New class add element selection
  const changeEle = document.querySelector(".change");
  const btnChgEle = document.querySelector(".click_btn");
  const windoEle = document.querySelector(".window");
  const headingEle = document.querySelector(".heading");

  if (!container.classList.contains("change") && changeEle)
    // container display proparties changes
    container.classList.add("change");
  container.classList.toggle("change");

  if (!button.classList.contains("click_btn") && btnChgEle)
    // button background proparties changes
    button.classList.add("click_btn");
  button.classList.toggle("click_btn");

  if (!body.classList.contains("window") && windoEle)
    // body background proparties changes
    body.classList.add("window");
  body.classList.toggle("window");

  if (!h1.classList.contains("heading") && headingEle)
    // h1 color proparties changes
    h1.classList.add("heading");
  h1.classList.toggle("heading");
}
