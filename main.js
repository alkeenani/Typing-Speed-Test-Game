//? Project Plan
//? 1 - Write User Name And Choose Difficulty Level
//? 2 - Show Settings And Start The Game
//? 3 - Pick Random Word And Display The Remaining Words
//? 4 - Run A Countdown Timer For Each Word
//? 5 - Compare The Typed Word And Add The Score
//? 6 - Show Win / Lose Message
//? 7 - Save Result Inside Local Storage And Show Old Results

//? Game Setting
const splashScreen = document.querySelector(".spalch-screen"),
  levelSelect = document.querySelector(".spalch-screen select"),
  userNameInput = document.querySelector(".inputUserName"),
  userNameDisplay = document.querySelector(".user-name"),
  gameLevel = document.querySelector(".setting-game .Level"),
  gameTime = document.querySelector(".setting-game .time"),
  timeLeft = document.querySelector(".info .time-left .time"),
  userScore = document.querySelector(".info .userscore"),
  wordCount = document.querySelector(".info .word-count"),
  targetWord = document.querySelector(".target-word"),
  startGameButton = document.querySelector(".start-game"),
  newGameButton = document.querySelector(".New-game"),
  textInput = document.querySelector(".text-input"),
  wordsContainer = document.querySelector(".words-Game"),
  gameResult = document.querySelector(".finsh"),
  resultsContainer = document.querySelector(".old-result");

//? Game Data (Variables That Change During The Game)
let remainingWords = [],
  playersData = [],
  currentWord = "",
  selectedLevel = "";

//? Time In Seconds For Each Level
const levelTime = {
  Easy: 5,
  Normal: 3,
  Hard: 2,
};

//? Word List For Every Level
const words = {
  Easy: [
    "cat",
    "dog",
    "book",
    "pen",
    "car",
    "sun",
    "moon",
    "tree",
    "home",
    "fish",
    "door",
    "milk",
    "apple",
    "water",
    "school",
    "table",
    "chair",
    "phone",
    "house",
    "green",
  ],

  Normal: [
    "computer",
    "keyboard",
    "javascript",
    "website",
    "developer",
    "programming",
    "internet",
    "function",
    "variable",
    "browser",
    "project",
    "student",
    "learning",
    "practice",
    "challenge",
    "application",
    "database",
    "frontend",
    "software",
    "language",
  ],

  Hard: [
    "development",
    "programming",
    "architecture",
    "implementation",
    "responsibility",
    "configuration",
    "authentication",
    "optimization",
    "asynchronous",
    "documentation",
    "environment",
    "functionality",
    "communication",
    "professional",
    "organization",
    "international",
    "compatibility",
    "administration",
    "cybersecurity",
    "transformation",
  ],
};

//? Load The Old Results From Local Storage When The Page Opens
loadResultsFromLocalStorage();

//? Save Or Update The Player Result Inside playersData
function savePlayerResult(name, level, score) {
  let playerData = {
    name: name,
    level: level,
    score: score,
  };

  //? If The Name Already Exists, Update Its Level And Score
  let existingPlayer = playersData.find((e) => e.name === name);
  if (existingPlayer) {
    existingPlayer.level = level;
    existingPlayer.score = score;
  } else {
    //? Otherwise Add The New Player To The List
    playersData.push(playerData);
  }
  saveResultsToLocalStorage();
}

//? Save playersData Inside Local Storage (Key: "info")
function saveResultsToLocalStorage() {
  window.localStorage.setItem("info", JSON.stringify(playersData));
}

//? Read playersData From Local Storage And Show It As Cards
function loadResultsFromLocalStorage() {
  resultsContainer.innerHTML = "";
  let storedData = localStorage.getItem("info");

  if (storedData) {
    let storedResults = JSON.parse(storedData);

    playersData = storedResults;
    storedResults.forEach((e) => {
      //? Build One Card For Each Saved Player
      let resultElement = document.createElement("div"),
        nameElement = document.createElement("h2"),
        levelElement = document.createElement("span"),
        scoreElement = document.createElement("span");

      resultsContainer.appendChild(resultElement);

      resultElement.append(nameElement, levelElement, scoreElement);

      nameElement.textContent = e.name;
      levelElement.textContent = e.level;
      scoreElement.textContent = e.score;
    });
  }
}

//? Start Game Setup (Wait Until The User Chooses A Level)
setupGameStart();
function setupGameStart() {
  levelSelect.addEventListener("change", (e) => {
    selectedLevel = e.target.value;
    splashScreen.style.display = "none";
    //? If No Name Was Typed, Use "Unkon" As The Default Name
    if (userNameInput.value === "") {
      userNameDisplay.textContent = "Unkon";
    } else {
      userNameDisplay.textContent = userNameInput.value;
    }
    updateGameSettings();
  });
}

//? Update Level Name, Time, And Word Count In The Settings Bar
function updateGameSettings() {
  gameLevel.textContent = `[${selectedLevel}]`;
  gameTime.textContent = `[${levelTime[selectedLevel]}]`;
  timeLeft.textContent = levelTime[selectedLevel];
  wordCount.textContent = words[selectedLevel].length;
}

//? Start The Game When The Button Is Clicked
startGameButton.onclick = startGame;
function startGame() {
  targetWord.style.display = "block";
  startGameButton.style.display = "none";
  textInput.focus();
  //? Copy The Chosen Level Words As A New List
  remainingWords = [...words[selectedLevel]];
  selectRandomWord();
  startTimer();
}

//? Pick A Random Word From remainingWords And Show The Rest
function selectRandomWord() {
  let randomIndex = Math.floor(Math.random() * remainingWords.length);

  currentWord = remainingWords[randomIndex];

  targetWord.textContent = currentWord;

  //? Remove The Chosen Word So It Is Not Picked Again
  remainingWords.splice(randomIndex, 1);

  wordsContainer.innerHTML = "";

  //? Show Every Remaining Word As A Span Inside wordsContainer
  for (let i = 0; i < remainingWords.length; i++) {
    let span = document.createElement("span");
    let txt = document.createTextNode(remainingWords[i]);

    span.appendChild(txt);
    wordsContainer.appendChild(span);
  }
}

//? Countdown Timer (Decreases One Second At A Time)
function startTimer() {
  timeLeft.textContent = levelTime[selectedLevel];
  let timer = setInterval(() => {
    timeLeft.textContent--;
    //? Check The Answer When The Time Reaches Zero
    if (timeLeft.textContent === "0") {
      clearInterval(timer);
      //? If The Typed Word Is Correct
      if (textInput.value === targetWord.textContent) {
        textInput.value = "";
        userScore.textContent++;
        //? Continue With The Next Word If Any Word Is Left
        if (remainingWords.length > 0) {
          selectRandomWord();
          startTimer();
        } else {
          //? No Words Left => Player Wins
          gameResult.classList.add("win");
          gameResult.textContent = "Congratz";
          savePlayerResult(
            userNameDisplay.textContent,
            gameLevel.textContent,
            `Score ${userScore.textContent}From${wordCount.textContent}`,
          );
          resetGame();
        }
      } else {
        //? Wrong Word => Player Loses
        textInput.classList.add("end");
        gameResult.classList.add("lose");
        gameResult.textContent = "Lose Play again";
        savePlayerResult(
          userNameDisplay.textContent,
          gameLevel.textContent,
          `Score ${userScore.textContent}From${wordCount.textContent}`,
        );
        resetGame();
      }
    }
  }, 1000);
}

//? Reset The Game So The User Can Play Again
function resetGame() {
  newGameButton.style.display = "block";
  newGameButton.onclick = () => {
    splashScreen.style.display = "flex";
    newGameButton.style.display = "none";
    targetWord.style.display = "none";
    startGameButton.style.display = "block";
    wordsContainer.textContent = "Word Show Will Here";
    textInput.classList.remove("end");
    gameResult.textContent = "";
    userScore.textContent = "0";
    levelSelect.value = "";
    loadResultsFromLocalStorage();
  };
}