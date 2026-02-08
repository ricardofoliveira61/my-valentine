const noButtn = document.getElementById("no");
const yesButton = document.getElementById("yes");
const buttonsDiv = document.querySelector(".buttons-div");
const gif = document.querySelector(".tenor-gif-embed");
const container = document.querySelector(".container")

noButtn.addEventListener("click", (e) => e.preventDefault())

yesButton.addEventListener("click", () => {
  container.style.height = "700px"
  noButtn.style.display = "none";
  yesButton.style.display = "none";

  setTimeout(() => {
    gif.classList.add("show");
    buttonsDiv.appendChild(gif);
  }, 100)
})

noButtn.addEventListener("mouseover", () => {

  const noRect = noButtn.getBoundingClientRect();

  const maxX = buttonsDiv.clientWidth - noButtn.offsetWidth;
  const maxY = buttonsDiv.clientHeight - noButtn.offsetHeight;
  const minX = container.getBoundingClientRect().left;

  let randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  if (noRect.left - randomX < minX) {
    randomX = -5
  }

  noButtn.style.transform = `translate(${-randomX}px, ${-randomY}px)`;
})


noButtn.addEventListener("click", () => {

  const noRect = noButtn.getBoundingClientRect();

  const maxX = buttonsDiv.clientWidth - noButtn.offsetWidth;
  const maxY = buttonsDiv.clientHeight - noButtn.offsetHeight;
  const minX = container.getBoundingClientRect().left;

  let randomX = Math.random() * maxX * 2;
  const randomY = Math.random() * maxY;

  if (noRect.left - randomX < minX) {
    randomX = -5
  }

  noButtn.style.transform = `translate(${-randomX}px, ${-randomY}px)`;
})

