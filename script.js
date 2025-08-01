let turn = "X";
let gameOver = false;

const bgMusic = document.getElementById("bgMusic");
const tingSound = document.getElementById("tingSound");
const gameOverSound = document.getElementById("gameOverSound");
const winGifGif = document.getElementById("winGif");

// Play background music after a slight delay
setTimeout(() => {
  bgMusic.play();
}, 1000);

// Function to change turn
const changeTurn = () => turn === "X" ? "O" : "X";

// Function to check win
const checkWin = () => {
  const boxText = document.getElementsByClassName("box");
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],  // rows
    [0,3,6], [1,4,7], [2,5,8],  // cols
    [0,4,8], [2,4,6]            // diagonals
  ];

  for (let win of wins) {
    let [a, b, c] = win;
    if (
      boxText[a].innerText &&
      boxText[a].innerText === boxText[b].innerText &&
      boxText[a].innerText === boxText[c].innerText
    ) {
      document.getElementById("turn").innerText = boxText[a].innerText + " Won!";
      gameOver = true;
      winGif.style.display = "block";
      gameOverSound.play();
      //bgMusic.pause();
      return;
    }
  }
};

// Handle box click
const handleClick = (box) => {
  if (box.innerText === "" && !gameOver) {
    box.innerText = turn;
    tingSound.play();
    checkWin();
    if (!gameOver) {
      turn = changeTurn();
      document.getElementById("turn").innerText = "Turn for " + turn;
    }
  }
};
function startGame() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game-screen").style.display = "block";
  bgMusic.play(); // Start background music now that user has interacted
}

// Reset game
const resetGame = () => {
  let boxes = document.getElementsByClassName("box");
  Array.from(boxes).forEach(box => {
    box.innerText = "";
  });
  turn = "X";
  gameOver = false;
  winGif.style.display = "none";
  document.getElementById("turn").innerText = "Turn for " + turn;
  bgMusic.play();
};


