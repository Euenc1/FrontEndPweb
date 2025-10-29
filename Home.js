const track = document.querySelector(".carousel-track");

const cards = Array.from(track.children);

const clone = cards.map(card => card.cloneNode(true));

clone.forEach(card => track.appendChild(card));

track.addEventListener("mouseenter", () => {
  track.style.animationPlayState = "paused";
});

track.addEventListener("mouseleave", () => {
  track.style.animationPlayState = "running";
});
