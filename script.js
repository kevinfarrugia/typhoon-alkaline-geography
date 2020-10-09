let btn = document.querySelector(".btn");
let item = document.querySelector(".box");

btn.onclick = function() {
  if (item.className === "box-animate") {
    item.classList.remove("box-animate");
  } else {
    item.classList.add("box-animate");
  }
};
