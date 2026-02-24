function triggerLightning() {
  document.body.classList.add("flash");
  document.body.classList.add("shake");

  setTimeout(() => {
    document.body.classList.remove("flash");
    document.body.classList.remove("shake");
  }, 400);
}

// Random lightning every 5–7 seconds
setInterval(() => {
  triggerLightning();
}, Math.random() * 5000 + 2000);

const rainContainer = document.querySelector(".rain");

function createRain() {
  for (let i = 0; i < 100; i++) {

    const drop = document.createElement("div");
    drop.classList.add("drop");

    drop.style.left = Math.random() * window.innerWidth + "px";
    drop.style.animationDuration = Math.random() * 1 + 0.5 + "s";
    drop.style.opacity = Math.random();

    rainContainer.appendChild(drop);
  }
}

createRain();

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

});





const text = ["AI Engineer", "Full Stack Developer", "Tech Explorer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

  if (count === text.length) {
    count = 0;
  }

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if(letter.length === currentText.length){
    setTimeout(() => {
      index = 0;
      count++;
    }, 250);
  }


  setTimeout(type, 100);

})();

// ================= SKILL CLICK GLOW =================

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card => {
  card.addEventListener("click", () => {

    // remove active from others
    skillCards.forEach(c => c.classList.remove("active"));

    // add active to clicked one
    card.classList.add("active");

  });
});

