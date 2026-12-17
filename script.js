console.log("script loaded");
const puzzles = [
    {
      word: "CARPE", clue: "_____ diem", translation: "Tver dienu!", type: "from",
      options: ["Dead Poets Society", "Troy", "A", "B"], answer: "Dead Poets Society",
      grammar: "GRAMMAR EXP"
    },
    {
        word: "BRUTE", clue: "Et tu, _____?", translation: "Un tu, Brūt?", type: "from",
        options: ["Dead Poets Society", "Troy", "A", "B"], answer: "Dead Poets Society",
        grammar: "GRAMMAR EXP"
      }
  ];
  

  //GAME
  let current = 0;          // which puzzle we are on 
  let tries = 0;            // guesses used so far
  const MAX_TRIES = 6;
  
  function get(id) {        // shortcut for finding a part of the page
    return document.getElementById(id);
  }
  
  function loadPuzzle() {
    const p = puzzles[current];
    tries = 0;
    get("clue").textContent = p.clue + " (" + p.translation + ")";
    makeBoard();
  }
  
  loadPuzzle();
 
  function makeBoard() {
    get("board").textContent = "";
    for (let r = 0; r < MAX_TRIES; r++) {      // one row per try
      const row = document.createElement("div");
      row.className = "row";
      for (let i = 0; i < 5; i++) {            // 5 squares per row
        const tile = document.createElement("span");
        tile.className = "tile";
        row.appendChild(tile);
      }
      get("board").appendChild(row);
    }
  }

  function addRow(guess, word) {
    const tiles = get("board").children[tries].children;   // current row
    const spare = [];                          // letters not matched exactly
  
    for (let i = 0; i < 5; i++) {
      if (guess[i] !== word[i]) spare.push(word[i]);
    }
    for (let i = 0; i < 5; i++) {
      const at = spare.indexOf(guess[i]);
      tiles[i].textContent = guess[i];
  
      if (guess[i] === word[i]) {
        tiles[i].className = "tile green";
      } else if (at > -1) {
        tiles[i].className = "tile yellow";
        spare.splice(at, 1);
      } else {
        tiles[i].className = "tile grey";
      }
    }
  }

  get("go").onclick = function () {
    const p = puzzles[current];
    const guess = get("guess").value.toUpperCase();
  
    if (guess.length !== 5) {
      get("message").textContent = "Ieraksti 5 burtus!";
      return;                                  // stop here
    }
  
    addRow(guess, p.word);
    tries++;                                   // move to the next row
    get("guess").value = "";
  
    if (guess === p.word || tries === MAX_TRIES) {
      get("go").disabled = true;
      get("message").textContent = "Trūkstošais vārds bija " + p.word + ".";
    }
  };

 //START SCREEN
  get("play").onclick = function () {
    get("start").hidden = true;    // hide the start screen
    get("game").hidden = false;    // show the game
    get("guess").focus();
  };