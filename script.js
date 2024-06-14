let btn = document.querySelector(".btn");
let item = document.querySelector(".box");

btn.addEventListener('click', (e) => {
  setTimeout(() => {
    item.classList.toggle('animate');
    item.addEventListener('animationend', animationEndCallback);
  })
});

let animationEndCallback = (e) => {
  setTimeout(() => {
    item.removeEventListener('animationend', animationEndCallback);
    item.classList.remove('animate');
  });
}
