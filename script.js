divGrid = document.querySelector(".div-grid");

function createGrid(num_squares_per_side) {

    for(let i=0; i<num_squares_per_side; i++) {
        divRow = document.createElement("div");
        divRow.classList.add("div-row");

        for(let j=0; j<num_squares_per_side; j++) {
            divSquare = document.createElement("div");
            divSquare.classList.add("div-square");
            divRow.appendChild(divSquare);
        }
        
        divGrid.appendChild(divRow);
    }
}

createGrid(16);