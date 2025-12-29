const hero = document.querySelector(".hero");

const images = [
  "../image/home/hero.png",
  "../image/home/hero-2.jpg",
  "../image/home/hero-3.jpg",
];

let index = 0;

setInterval(() => {
  index = (index + 1) % images.length;
  hero.style.backgroundImage = `url("${images[index]}")`;
}, 4000);
