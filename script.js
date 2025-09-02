const typedText = document.querySelector(".typing");
const words = ["Youtuber", "Designer", "Developer", "Blogger"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
  currentWord = words[i];
  if (isDeleting) {
    typedText.textContent = currentWord.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  } else {
    typedText.textContent = currentWord.substring(0, j++);
    if (j === currentWord.length + 1) {
      isDeleting = true;
    }
  }
  setTimeout(typeEffect, isDeleting ? 100 : 200);
}

typeEffect();
