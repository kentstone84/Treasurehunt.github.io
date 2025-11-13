# King Tut's Tomb - Treasure Hunt Game

A browser-based treasure hunt game themed around ancient Egyptian exploration. Players navigate a 3x3 grid to find hidden treasures while avoiding curses.

## Live Demo

Visit the game at: [https://treasurehunt.github.io](https://treasurehunt.github.io)

## About The Project

This interactive web game challenges players to uncover the diamond treasure hidden within King Tut's tomb while avoiding the cursed mummy. Each playthrough randomizes the positions, making every game unique.

## Features

- **Randomized Gameplay**: Diamond and mummy positions change with each game
- **Egyptian Theme**: Authentic King Tut imagery and themed design
- **Simple Controls**: Click-to-reveal tile mechanics
- **Instant Feedback**: Win/lose alerts with corresponding emojis
- **Restart Functionality**: Easy game reset with Start button

## How to Play

1. Click any tile on the 3x3 grid to reveal what's underneath
2. Find the 💎 diamond to win the game
3. Avoid the 🧟‍♂️ mummy or you lose
4. Clicking ⌛ sand hourglasses lets you continue playing
5. Click "Start Game" to restart at any time

## Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Styling and animations (fade-in effects)
- **Vanilla JavaScript**: Game logic and interactivity

## Project Structure

```
.
├── index.html          # Main game page
├── treasurehunt.css    # Styles and animations
├── treasurehunt.js     # Game logic
└── game/               # Alternative version directory
```

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Treasurehunt/Treasurehunt.github.io.git
   ```

2. Navigate to the project directory:
   ```bash
   cd Treasurehunt.github.io
   ```

3. Open `index.html` in your browser, or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Or using Node.js
   npx serve
   ```

4. Visit `http://localhost:8000` in your browser

## Development

This project uses vanilla JavaScript with no external dependencies, making it lightweight and easy to understand. The game logic handles:

- Random position generation for game elements
- Collision detection to ensure diamond and mummy don't occupy the same tile
- DOM manipulation for revealing tiles
- Game state management

## Future Enhancements

Potential improvements could include:
- Score tracking system
- Difficulty levels (larger grids)
- Sound effects and music
- Mobile-responsive design
- Leaderboard functionality
- Multiple treasure types

## License

This project is open source and available for educational purposes.

## Acknowledgments

- King Tut imagery sourced from historical archives
- Inspired by classic memory and minesweeper games
