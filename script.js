// Halaman transisi
const openBtn = document.getElementById("openBtn");
const cover = document.getElementById("cover");
const main = document.getElementById("main");
const music = document.getElementById("bg-music");

openBtn.addEventListener("click", () => {
  cover.classList.remove("active");
  main.classList.add("active");
  music.play();
});

// Countdown
const eventDate = new Date("Jan 1, 2026 08:00:00").getTime();

const countdown = setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;

  if (distance < 0) {
    clearInterval(countdown);
    document.getElementById("countdown").innerHTML = "<h3>Acara Sedang Berlangsung 🎉</h3>";
  }
}, 1000);
