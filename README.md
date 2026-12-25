# Typing Speed Test Game

A browser typing game against the clock: enter your name, pick a difficulty, and type each word correctly before its countdown runs out — one wrong word ends the run.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Live demo:** https://alkeenani.github.io/Typing-Speed-Test-Game/

![Typing Speed Test Game start screen](docs/screenshot.svg)

## Features

- **Name and difficulty splash screen** — type your name and choose Easy, Normal, or Hard to enter the game
- **Three levels, 20 words each** — short everyday words on Easy (`cat`, `apple`, `school`), longer tech vocabulary on Normal (`javascript`, `developer`, `database`), and long words on Hard (`implementation`, `authentication`, `cybersecurity`)
- **Per-word countdown** — 5 seconds per word on Easy, 3 on Normal, and 2 on Hard; your answer is checked when the timer reaches zero
- **Random order, no repeats** — each word is drawn at random from the level list and removed, while the remaining words stay visible as chips below
- **Score tracking** — live score out of the level's 20 words, with the level and seconds-per-word shown in the settings bar
- **Win or lose** — clear all 20 words to win; a single incorrect word ends the game immediately, with a New Game button to play again
- **Saved results** — each player's name, level, and score are stored in `localStorage` and shown as result cards on the page; replaying with the same name updates that player's card instead of adding a duplicate

## Tech stack

- **HTML5** — splash screen, game layout, and results area (`index.html`)
- **CSS3** — custom stylesheet with CSS variables, flex layouts, and gradient result cards (`main.css`)
- **Vanilla JavaScript** — word lists, countdown timer, scoring, and `localStorage` results (`main.js`)

## Getting started

No dependencies or build step — open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/alkeenani/Typing-Speed-Test-Game.git
cd Typing-Speed-Test-Game
python -m http.server 8000
# then open http://localhost:8000
```

Enter your name, choose a category, press **Start Game**, and type each word before its timer hits zero.

## Project structure

```text
Typing-Speed-Test-Game/
├── index.html   # Splash screen (name + level), game UI, results area
├── main.css     # Styles: splash overlay, word chips, score bar, result cards
└── main.js      # Word lists per level, timer, scoring, saved results
```

## What I learned

- Driving a timed game loop with `setInterval` — countdown, answer check, next word, win/lose
- Managing a shrinking word pool so words never repeat within a run
- Persisting per-player results in `localStorage`, including updating an existing player's record

## Author

**Mohamed Ebrahim** — MERN Stack / Front-End Developer

- Portfolio: https://my-portfolio-alkenani.vercel.app/
- LinkedIn: https://www.linkedin.com/in/mohamed-alkenani/
- GitHub: [@alkeenani](https://github.com/alkeenani)
