/* Unlock */
function unlock() {
  const pass = document.getElementById("password").value;
  if (pass === "1710") {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("music").play();
    startStory();
  } else {
    document.getElementById("error").style.display = "block";
  }
}

/* Typing Effect */
const text = "Happy Birthday, Archana ❤️";
let i = 0;

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 100);
  }
}

/* Auto Scroll */
let index = 0;
const sections = document.querySelectorAll(".section");

function startStory() {
  typeText();
  setInterval(() => {
    if (index < sections.length) {
      sections[index].scrollIntoView({ behavior: "smooth" });
      index++;
    }
  }, 7000);
}

/* Swipe Navigation */
let startX = 0;
document.addEventListener("touchstart", e => startX = e.touches[0].clientX);
document.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  if (startX - endX > 50 && index < sections.length) {
    sections[index].scrollIntoView({ behavior: "smooth" });
    index++;
  }
});

/* Hearts */
setInterval(() => {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "❤️";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 6000);
}, 400);

/* Confetti */
setInterval(() => {
  const c = document.createElement("div");
  c.className = "confetti";
  c.style.left = Math.random() * 100 + "vw";
  c.style.width = "8px";
  c.style.height = "8px";
  c.style.background = ["#ff5da2","#ffd1dc","#ffe066","#cdb4db"][Math.floor(Math.random()*4)];
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 5000);
}, 250);
