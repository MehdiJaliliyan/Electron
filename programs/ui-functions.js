// automatic banner changer

const bannerImages = document.querySelectorAll(".banner-wrapper");

setInterval(() => {
  if (bannerImages[0].classList.contains("active")) {
    bannerImages[0].classList.remove("active");
    bannerImages[0].classList.add("end");

    bannerImages[1].classList.remove("end");
    bannerImages[1].classList.add("start");

    bannerImages[2].classList.remove("start");
    bannerImages[2].classList.add("active");
  } else if (bannerImages[0].classList.contains("end")) {
    bannerImages[0].classList.remove("end");
    bannerImages[0].classList.add("start");

    bannerImages[1].classList.remove("start");
    bannerImages[1].classList.add("active");

    bannerImages[2].classList.remove("active");
    bannerImages[2].classList.add("end");
  } else if (bannerImages[0].classList.contains("start")) {
    bannerImages[0].classList.remove("start");
    bannerImages[0].classList.add("active");

    bannerImages[1].classList.remove("active");
    bannerImages[1].classList.add("end");

    bannerImages[2].classList.remove("end");
    bannerImages[2].classList.add("start");
  }
}, 5000);

// main swiper collection
var swiper = new Swiper(".mySwiper", {
  slidesPerView: "auto",
  freeMode: true,
  mousewheel: true,
  keyboard: true,
  navigation: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// sticky menu breakAfter
const header = document.querySelector(".header--menu");
const sticky = header.offsetTop;

window.onscroll = () => {
  if (window.pageYOffset > sticky) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
};

// hot deal timeout
var countDownDate = new Date("December 30, 2025 15:37:25").getTime();

let x = setInterval(() => {
  let now = new Date().getTime();

  let distance = countDownDate - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.querySelector("#days").textContent = days;
  document.querySelector("#hours").textContent = hours;
  document.querySelector("#minutes").innerHTML = minutes;
  document.querySelector("#seconds").textContent = seconds;

  if (distance < 0) {
    clearInterval(x);
  }
}, 1000);

// dropdown basket active and disable
const basket = document.querySelector(".fa-shopping-basket");
const dropdown = document.querySelector(".basket--dropdown");

basket.addEventListener("click", function () {
  if (dropdown.classList.contains("active")) {
    dropdown.classList.remove("active");
  } else {
    dropdown.classList.add("active");
  }
});
