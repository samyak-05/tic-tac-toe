// -------------------------------
// TIC-TAC-TOE GAME IN JAVASCRIPT
// -------------------------------

// Creating a grid array of 9 cells initialized to null
let grid = new Array(9).fill(null);

// Game control variables
let started = false;       
let turn = 0;              
let winner = '';           
let scoreX = 0;            
let scoreO = 0;            
let change = 0;            
let chances = 0;           

// Selecting important DOM elements
let btn = document.querySelectorAll(".square");  
let str = document.querySelector(".start");     
let res = document.querySelector(".restart");    
let ins = document.querySelector(".instructions"); 
let sc = document.querySelector(".score");       

// Adding event listeners to start and restart buttons
str.addEventListener("click", start);    
res.addEventListener("click", restart);   

// Initialize the scoreboard on page load
sc.innerHTML = `Player O: ${scoreO} <br> Player X: ${scoreX}`;


game();

//Function to start a new game
//Resets the board and prepares it for a new round

function start() {
    if (!started) {
        reset();  // Clear previous board data
        turn = change % 2;  // Alternates who starts: X or O
        chances = turn + 9; // Ensures draw is counted after full 9 turns
        started = true;
        str.style.display = "none";
        ins.style.display = "none";
        res.style.display = "block";

        // Update scoreboard
        sc.innerHTML = `Player O: ${scoreO} <br> Player X: ${scoreX}`;
    }
}

//Function that adds click events to all squares
//Each click triggers a move and checks for win/draw

function game() {
    btn.forEach(b => {
        b.addEventListener("click", (event) => {
            // Prevent moves if game hasn’t started or already has a winner
            if (!started || winner) return;

            // Only allow marking empty cells
            if (b.innerText === "") {
                let num = parseInt(event.target.getAttribute("id")); // Get square index

                if (turn % 2 == 0) {
                    b.style.color = "red";
                    grid[num] = 'X';
                    b.innerText = 'X';
                    checkWinner();  // Check for win condition
                } else {
                    b.style.color = "blue";
                    grid[num] = 'O';
                    b.innerText = 'O';
                    checkWinner();  
                }
            }
        });
    });
}

// Function to check if there's a winner or a draw

function checkWinner() {
    // All possible winning combinations
    const winningCombos = [
        [0, 1, 2], // Top row
        [3, 4, 5], // Middle row
        [6, 7, 8], // Bottom row
        [0, 3, 6], // Left column
        [1, 4, 7], // Middle column
        [2, 5, 8], // Right column
        [0, 4, 8], // Main diagonal
        [2, 4, 6]  // Anti-diagonal
    ];

    // Loop through all combinations and check for match
    for (let combo of winningCombos) {
        const [a, b, c] = combo;
        if (grid[a] && grid[a] === grid[b] && grid[a] === grid[c]) {
            winner = grid[a];  

            // Highlight winning combination
            btn[a].classList.add("win");
            btn[b].classList.add("win");
            btn[c].classList.add("win");

            // Display winner message
            ins.innerText = `${winner} Player Won`;
            ins.style.display = "block";

            // Show Play Again button
            str.innerText = "Play Again";
            str.style.display = "block";
            res.style.display = "none";

            // End current game
            started = false;
            change++;  // Alternate starter next game

            // Update scores
            if (winner == 'O') scoreO++;
            else if (winner == 'X') scoreX++;

            // Update scoreboard
            sc.innerHTML = `Player O: ${scoreO}<br> Player X: ${scoreX}`;
            return; 
        }
    }

    // No winner yet, continue game
    turn++;

    // If maximum chances used and still no winner, it's a draw
    if (turn == chances && winner == '') {
        ins.innerText = "Game Drawn";
        ins.style.display = "block";
        str.innerText = "Play Again";
        winner = '';
        res.style.display = "none";
        str.style.display = "block";
        started = false;
        change++; // Alternate starter next game
    }

    // Update scoreboard again (in case of draw)
    sc.innerHTML = `Player O: ${scoreO}<br> Player X: ${scoreX}`;
}


//Function to reset the board for a new game
//Clears all cell content and removes styles

function reset() {
    turn = 0;
    winner = '';
    grid.fill(null);  // Clear all grid data

    // Clear each square on the board
    btn.forEach(b => {
        b.innerText = '';      
        b.style.color = '';     
        b.classList.remove("win"); // Remove highlight if any
    });
}

//Function to restart the game without resetting scores
//Keeps the same player turn

function restart() {
    reset();       // Reset board only
    started = true; // Game continues
}