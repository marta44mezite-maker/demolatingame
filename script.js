console.log("script loaded");
const puzzles =  
[
    {
      word: "CARPE", clue: "____ diem", translation: "(Tver dienu!)", 
      type: "from",
      options: ["Groundhog Day", "Dead Poets Society", "Troy", "V for Vendetta"], answer: "Dead Poets Society",
      grammar: "<b>N.B.</b><br> carpo, -psi, -ptum, III [Eng. grab, grip, grasp]"
    },
    {
      word: "IACTA", clue: "Alea ____ est", translation: "(Kauliņi mesti!)", 
      type: "from",
      options: ["Troy", "The Holdovers", "The Odyssey", "B"], answer: "The Holdovers",
      grammar: "<b>N.B.</b><br> iaciō iēcī, iactus, III [Eng. to make go, cause to go, send; hence, to throw, cast, fling, hurl]"
    },
    {
      word: "DOMINE", clue: "Pie Jesu ____, dona eis requiem.", translation: "(Žēlsirdīgais Kungs Jēzu, dod viņiem mieru!)", 
      type: "from",
      options: ["Primal Fear", "The Omen", "Monty Python and the Holy Grail", "Conclave"], answer: "Monty Python and the Holy Grail",
      grammar: "<b>N.B.</b> <br> grammar"
    },
    //KUR NAV
    {
      word: "QUID", clue: "_____ pro quo.", translation: "(Dots pret dotu.)", 
      type: "not",
      options: ["The Silence of the Lambs", "Austin Powers in Goldmember", "The Lion King", "Harry Potter and the Prisoner of Azkaban"],
      answer: "Harry Potter and the Prisoner of Azkaban",
      grammar: "<b>N.B.</b><br> grammar"
    },
    {
      word: "BRUTE", clue: "Et tu, _____?", translation: "",
      type: "not",
      options: ["Mean Girls ", "Austin Powers in Goldmember", "The Lion King", "Harry Potter and the Prisoner of Azkaban"],
      answer: "Harry Potter and the Prisoner of Azkaban",
      grammar: "<b>N.B.</b><br> grammar"
    },
  ];
  

  //GAME!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  let current = 0;          // kura puzle šobrīd 
  let tries = 0;            // izmantotie mēģinājumi
  const MAX_TRIES = 6;
  
  function get(id) 
  {        
    return document.getElementById(id);
  }
  
  function shuffle(list) 
  {
    for (let i = list.length - 1; i > 0; i--) 
    {
      const j = Math.floor(Math.random() * (i + 1));   // rand pozicija 0 līdz i
      [list[i], list[j]] = [list[j], list[i]];         // shuffle
    }
  }

  function loadPuzzle() 
  {
    const p = puzzles[current];
    tries = 0;
    get("clue").textContent = p.clue + " " + p.translation;
    get("guess").maxLength = p.word.length;
    for (const id of ["message", "question", "choices", "grammar"]) 
    {
      get(id).textContent = "";
    }
    get("next").hidden = true;
    get("shot").hidden = true;
    get("guess").value = "";
    get("go").disabled = false;

    makeBoard();
  }
  
  // START
  const done = JSON.parse(sessionStorage.getItem("done") || "[]");
  let fresh = puzzles.filter(p => !done.includes(p.clue + p.type));

  if (fresh.length === 0)      // viss izspēlēts
  {
    done.length = 0;
    sessionStorage.removeItem("done");
    fresh = puzzles.slice();
  }

  puzzles.length = 0;
  puzzles.push(...fresh);

  shuffle(puzzles);
  loadPuzzle();
 
  function makeBoard() 
  {
    get("board").textContent = "";
    for (let r = 0; r < MAX_TRIES; r++) // viena rinda uz mēģinājumu
    {      
      const row = document.createElement("div");
      row.className = "row";
      for (let i = 0; i < puzzles[current].word.length; i++) // izveidotie kvandr
      {            
        const tile = document.createElement("span");
        tile.className = "tile";
        row.appendChild(tile);
      }
      get("board").appendChild(row);
    }
  }

  function addRow(guess, word) 
  {
    const tiles = get("board").children[tries].children;   
    const spare = [];                          
  
    for (let i = 0; i < word.length; i++) 
    {
      if (guess[i] !== word[i]) spare.push(word[i]);
    }
    for (let i = 0; i < word.length; i++) 
    {
      const at = spare.indexOf(guess[i]);
      tiles[i].textContent = guess[i];
  
      if (guess[i] === word[i]) 
      {
        tiles[i].className = "tile green";
      } else if (at > -1) 
      {
        tiles[i].className = "tile yellow";
        spare.splice(at, 1);
      } else 
      {
        tiles[i].className = "tile grey";
      }
    }
  }

  get("go").onclick = function () 
  {
    const p = puzzles[current];
    const guess = get("guess").value.toUpperCase();
  
    if (guess.length !== p.word.length) 
    {
      get("message").textContent = "Ieraksti " + p.word.length + " burtus!";
      return;                                  
    }
  
    addRow(guess, p.word);
    tries++;                                   
    get("guess").value = "";
  
    if (guess === p.word || tries === MAX_TRIES) 
    {
      get("go").disabled = true;
      get("message").innerHTML = "Trūkstošais vārds bija <strong>" + p.word + "</strong>.";
      done.push(p.clue + p.type);                              // pievienot list
      sessionStorage.setItem("done", JSON.stringify(done));    // save
      askMovie();
    }
  };

  get("guess").addEventListener("keydown", function(event) 
  {
    if (event.key === "Enter" && !get("go").disabled) 
    {
      event.preventDefault();
      get("go").click();
    }
  });

  const questions = 
  {
    from: "Kurā filmā iekļauts šis spārnotais teiciens?",
    not: "Kurā filmā šis spārnotais teiciens NAV iekļauts?",
    shown: "Kurā filmā redzams šāds kadrs ar latīņu teicienu?"
  };
  
  function askMovie() 
  {
    const p = puzzles[current];
    get("question").textContent = questions[p.type];
  
    if (p.type === "shown") 
    {            // IR SCREENCAP
      get("shot").src = p.image;
      get("shot").hidden = false;
    }
  
    shuffle(p.options);

    for (const movie of p.options)    // filmu izvelnes pogas
    {     
      const button = document.createElement("button");
      button.textContent = movie;
      button.onclick = function () { reveal(movie); };
      get("choices").appendChild(button);
    }
  }
  
  function reveal(choice) 
  {
    const p = puzzles[current];
    get("choices").textContent = "";
    const start = choice === p.answer ? "Pareizi! " : "Nepareizi... ";
    get("question").textContent = start + "Pareizā atbilde: " + p.answer;
    get("grammar").innerHTML = p.grammar;
    get("next").hidden = false;
  }

  get("next").onclick = function () 
  {
    current++;                          // uz nākamo puzli
    if (current === puzzles.length)     // vairs nav puzzles
    {
      get("game").innerHTML = 
      `
      <h1 class="end-title">Perfectum!</h1>
      <p class="end-latin">Omnia certamina peracta sunt</p>
      <p class="end-translation">(jeb visi pārbaudījumi ir pārvarēti).</p>
      <p class="end-thanks">Paldies par spēlēšanu!</p>
      `;
      return;
    }
    loadPuzzle();
  };

 //START SCREEN
  get("play").onclick = function () 
  {
    get("start").hidden = true;    
    get("game").hidden = false;    
    get("guess").focus();
  };
  
  