import { cases } from "./helper.js";

const titleTop = document.querySelector(".title-slice-top");
const titleBottom = document.querySelector(".title-slice");
const subtitle = document.querySelector(".page-subTitle");
const pageLogo = document.querySelector(".header");
const container = document.querySelector(".right-detail");
const items = document.querySelectorAll(".image-item");
const buttons = document.querySelectorAll(".page-switcher button");

let activeIndex = Number(localStorage.getItem("activeCaseIndex"));

let subtitleTimer;

function typeSubtitle(text, speed = 80) {
  clearTimeout(subtitleTimer);
  subtitle.textContent = "";

  const words = text.split(" ");
  let i = 0;

  function write() {
    subtitle.textContent += (i ? " " : "") + words[i];
    i++;

    i < words.length ? (subtitleTimer = setTimeout(write, speed)) : null;
  }

  write();
}

function animateTitle(element, text) {
  element.classList.add("title-exit");

  setTimeout(() => {
    element.textContent = text;
    element.classList.remove("title-exit");
  }, 500);
}

function updateContent(index) {
  const data = cases[index];

  animateTitle(titleTop, data.titleTop);
  animateTitle(titleBottom, data.titleBottom);

  typeSubtitle(data.subtitle);

  document.body.style.background = data.pageBackground;
  pageLogo.style.color = data.logoColor;
}

function setActive(index) {
  items.forEach((item, i) => {
    item.classList.toggle("active", i === index);
    item.style.background =
      i === index ? cases[i].gradient : "rgba(235,208,209,0.05)";
  });

  buttons.forEach((btn, i) => {
    btn.className = i === index ? "switcher-active" : "switcher-inactive";
  });

  activeIndex = index;
  localStorage.setItem("activeCaseIndex", index);
}

function getClosestIndex() {
  const center = container.scrollTop + container.clientHeight / 2;

  return [...items].reduce((closest, item, i) => {
    const itemCenter = item.offsetTop + item.offsetHeight / 2;
    return Math.abs(center - itemCenter) <
      Math.abs(
        center - (items[closest].offsetTop + items[closest].offsetHeight / 2),
      )
      ? i
      : closest;
  }, 0);
}

container.addEventListener("scroll", () => {
  const index = getClosestIndex();
  if (index !== activeIndex) {
    setActive(index);
    updateContent(index);
  }
});

buttons.forEach((button, index) => {
  button.addEventListener("click", handleClick);

  function handleClick() {
    items[index].scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setActive(index);
    updateContent(index);
  }
});

items[activeIndex].scrollIntoView({ block: "center" });
setActive(activeIndex);
updateContent(activeIndex);
