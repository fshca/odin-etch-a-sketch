btnSquares = document.querySelector(".btn-squares");
labelSquares = document.querySelector(".label-squares");
divGrid = document.querySelector(".div-grid");

function btnSquaresEventClick(event) {
    let squares_per_side = 
        prompt("Number of squares per side (max 100):");

    if(!squares_per_side) {
        squares_per_side = 16;
    } 
    if(squares_per_side > 100) {
        squares_per_side = 100;
    }

    labelSquares.textContent = squares_per_side;

    cleanDivGrid();
    createGrid(squares_per_side);
}

function divSquareEventMouseenter(event) {
    const OPACITY_RATE = 0.2;

    let divSquare = event.target;
    let opacity = Number.parseFloat(divSquare.style.opacity);

    // Set a random color to the square, if didn't had one
    if(!divSquare.getAttribute("style")) {
        divSquare.setAttribute(
            "style", 
            "background-color: " + randomColorString() + ";" + 
            "opacity: " + OPACITY_RATE + ";",
        );
    }
    // Increase opacity of the square, in a 20% until 100%
    else if(opacity < 1){
        divSquare.style.opacity = opacity + OPACITY_RATE;
    }
}

function cleanDivGrid() {
    let childs = divGrid.querySelectorAll(".div-row");

    for(child of childs) {
        divGrid.removeChild(child);
    }
}

function createGrid(squares_per_side) {
    // Grid rows
    for(let i=0; i<squares_per_side; i++) {
        // Create the row
        divRow = document.createElement("div");
        divRow.classList.add("div-row"); // Add style to the row

        // Squares in each row
        for(let j=0; j<squares_per_side; j++) {
            // Create the square
            divSquare = document.createElement("div");
            divSquare.classList.add("div-square"); // Add style to the square

            // Change square color when the mouse enter on it
            divSquare.addEventListener("mouseenter", divSquareEventMouseenter);

            divRow.appendChild(divSquare); // Add the square to the row
        }
        
        divGrid.appendChild(divRow); // Add the row to the grid
    }
}

function randomColorString() {
    let red = randomInt(255);
    let green = randomInt(255);
    let blue = randomInt(255);

    return "rgb(" + red + " " + green + " " + blue + ")";
}

function randomInt(max) {
    return Math.floor(Math.random() * max);
}

btnSquares.addEventListener("click", btnSquaresEventClick);

// INITIAL SETUP

const NUM_SQUARES = 16;

createGrid(NUM_SQUARES);

labelSquares.textContent = NUM_SQUARES;