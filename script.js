// Typing effect
const text = ["Web Developer", "Tech Enthusiast", "Content Creator"];
let i = 0, j = 0;
let currentText = "";
let isDeleting = false;

function type() {
  const header = document.getElementById("typing");
  if(i >= text.length) i = 0;
  if(!isDeleting && j <= text[i].length){
    currentText = text[i].substring(0,j);
    header.textContent = currentText;
    j++;
    setTimeout(type, 150);
  } else if(!isDeleting && j > text[i].length){
    isDeleting = true;
    setTimeout(type, 1000);
  } else if(isDeleting && j > 0){
    currentText = text[i].substring(0,j-1);
    header.textContent = currentText;
    j--;
    setTimeout(type, 100);
  } else {
    isDeleting = false;
    i++;
    setTimeout(type, 500);
  }
}

type();

// Scroll animation
const sections = document.querySelectorAll("section");
function reveal() {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if(top < windowHeight - 100){
      sec.classList.add("show");
    }
  });
}
window.addEventListener("scroll", reveal);
reveal();

// Gallery popup
const galleryImages = document.querySelectorAll(".gallery-img");
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const closeBtn = document.getElementById("close");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    popup.style.display = "flex";
    popupImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if(e.target === popup) {
    popup.style.display = "none";
  }
});
