let currentPage = 1;
const totalPages = 1000;

const sentences = [
  "Technology continues to shape the way people communicate around the world.",
  "Learning how code works helps you understand how websites are built.",
  "Small projects are the best way to improve programming skills.",
  "Design and logic work together in modern web development.",
  "Creativity plays an important role in writing clean and useful code.",
  "Websites are often built using HTML, CSS, and JavaScript.",
  "Every page can tell a different story through text and layout.",
  "Practice makes complex ideas easier to understand over time."
];

function generateText() {
  let text = "";
  for (let i = 0; i < 3; i++) {
    const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
    text += randomSentence + " ";
  }
  return text;
}

function updatePage() {
  document.getElementById("text").innerText = generateText();
  document.getElementById("pageNumber").innerText = `Page ${currentPage}`;
}

function nextPage() {
  if (currentPage < totalPages) {
    currentPage++;
    updatePage();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    updatePage();
  }
}

// Load first page
updatePage();
