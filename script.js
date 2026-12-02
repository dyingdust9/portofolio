// Marquee: ulangi isi sampai cukup panjang, lalu gandakan agar looping mulus
const track = document.querySelector(".track");
if (track && track.children.length) {
  const kecepatan = 250; // piksel per detik
  const grup = track.innerHTML;
  let n = 0;

  while (track.scrollWidth < window.innerWidth * 1.5 && n < 20) {
    track.innerHTML += grup;
    n++;
  }
  track.innerHTML += track.innerHTML;
  track.style.animationDuration = track.scrollWidth / 2 / kecepatan + "s";
}

// Elemen muncul pelan saat di-scroll
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((el) => {
    el.classList.add("siap");
    io.observe(el);
  });
}

// Lingkaran lime di hero mengikuti kursor
const hero = document.querySelector(".hero");
const blob = document.getElementById("blob");

if (hero && blob) {
  let tx = 0, ty = 0, x = 0, y = 0;

  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left - r.width / 2) * 0.25;
    ty = (e.clientY - r.top - r.height / 2) * 0.25;
  });
  hero.addEventListener("mouseleave", () => { tx = 0; ty = 0; });

  function gerak() {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    blob.style.transform =
      "translate(calc(-50% + " + x + "px), calc(-50% + " + y + "px))";
    requestAnimationFrame(gerak);
  }
  gerak();
}

// Lime di daftar project melebar dari titik masuk kursor
document.querySelectorAll(".list a").forEach((a) => {
  const atur = (e) => {
    const r = a.getBoundingClientRect();
    a.style.setProperty("--x", e.clientX - r.left + "px");
    a.style.setProperty("--y", e.clientY - r.top + "px");
  };
  a.addEventListener("mouseenter", atur);
  a.addEventListener("mouseleave", atur);
});