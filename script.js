
// Ingredimark – JavaScript

// Automātiski parāda aktuālo gadu mājaslapas kājenē

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

