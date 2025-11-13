// Connect HTML to JS
// alert("You're connected!")

// Initialize random positions for the diamond (win) and zombie (lose)
let zombie = Math.floor(Math.random() * 9);
let diamond = Math.floor(Math.random() * 9);

// Ensure zombie and diamond are in different positions
while (diamond === zombie) {
  diamond = Math.floor(Math.random() * 9);
}

// Function to handle tile clicks
// Takes an id from the clicked tile and reveals what's underneath
const imgChanger = (id) => {

  // Get the tile element
  const tile = document.getElementById(id);

  // Change the tile content based on what's underneath
  if (diamond === id) {
    tile.innerHTML = '<span class="tile-emoji">💎</span>';
    setTimeout(() => {
      alert("Congratulations! You found the treasure and won!");
    }, 100);
  } else if (zombie === id) {
    tile.innerHTML = '<span class="tile-emoji">🧟‍♂️</span>';
    setTimeout(() => {
      alert("Oh no! The mummy's curse got you! You lost!");
    }, 100);
  } else {
    tile.innerHTML = '<span class="tile-emoji">⌛</span>';
  }

  // Add a visual feedback effect
  tile.style.transform = "scale(0.95)";
  setTimeout(() => {
    tile.style.transform = "scale(1)";
  }, 150);
};
