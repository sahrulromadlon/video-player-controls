const trailer = document.getElementById("trailer");
const btn = document.getElementById("btn");
const soundBtn = document.getElementById("soundBtn");

if (trailer) trailer.muted = true;

btn?.addEventListener("click", () => {
  if (trailer.paused) {
    trailer.play().catch(() => {});
  } else {
    trailer.pause();
  }

  btn.textContent = trailer.paused ? "Play" : "Pause";
});

soundBtn?.addEventListener("click", () => {
  trailer.muted = !trailer.muted;
  soundBtn.textContent = trailer.muted ? "Unmute" : "Mute";
});

trailer?.addEventListener("ended", () => {
  btn.textContent = "Play";
});

window.addEventListener("load", () => {
  if (btn) btn.textContent = trailer.paused ? "Play" : "Pause";
  if (soundBtn) soundBtn.textContent = trailer.muted ? "Unmute" : "Mute";
});
