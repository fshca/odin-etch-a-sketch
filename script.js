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
    let divSquare = event.target;

    divSquare.style.backgroundColor = randomColorString();
}

function cleanDivGrid() {
    let childs = divGrid.querySelectorAll(".div-row");

    for(child of childs) {
        divGrid.removeChild(child);
    }
}

function createGrid(squares_per_side) {
    for(let i=0; i<squares_per_side; i++) {
        divRow = document.createElement("div");
        divRow.classList.add("div-row");

        for(let j=0; j<squares_per_side; j++) {
            divSquare = document.createElement("div");
            divSquare.classList.add("div-square");
            divSquare.addEventListener("mouseenter", divSquareEventMouseenter);

            divRow.appendChild(divSquare);
        }
        
        divGrid.appendChild(divRow);
    }
}

function randomColorString() {
    let red = randomInt(255);
    let green = randomInt(255);
    let blue = randomInt(255);
    let alpha = Math.random(); // 0 <= random < 1

    return "rgb(" + red + " " + green + " " + blue + " / " + alpha + ")";
}

function randomInt(max) {
    return Math.floor(Math.random() * max);
}

btnSquares.addEventListener("click", btnSquaresEventClick);

// INITIAL SETUP

const NUM_SQUARES = 16;

createGrid(NUM_SQUARES);

labelSquares.textContent = NUM_SQUARES;