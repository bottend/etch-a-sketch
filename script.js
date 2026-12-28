const container = document.querySelector(".square-container");

const dimensionsButton = document.querySelector("#dimensions-button");
const colorsButton = document.querySelector("#colors-button");
const clearButton = document.querySelector("#clear-button");

let isColorModeActive = false;

function renderGrid(dimensions) {
    for (let i = 0; i < (dimensions ** 2); i++) {
        let square = document.createElement("div");
        square.classList.add("square");

        let squareWidth = container.offsetWidth / dimensions;
        square.style.width = `${squareWidth}px`;

        container.append(square);
    }

    const squares = document.querySelectorAll(".square");

    function changeSquareColor(event) {
        if (isColorModeActive) {
            event.target.style.backgroundColor = generateRandomColorHex();
        } else {
            event.target.style.backgroundColor = "black";
        }
    }

    squares.forEach((square) => {
        square.addEventListener("mouseenter", changeSquareColor);
    });
}

let dimensions = 16;
renderGrid(dimensions);

dimensionsButton.addEventListener("click", handleChangeDimensions);

function clearGrid() {
    let square = container.lastElementChild;
    while (square) {
        container.removeChild(square);
        square = container.lastElementChild;
    }
}

function handleChangeDimensions() {
    const newDimensions = Number(prompt("How many squares per side? (1-100)"));

    if (newDimensions > 100 || newDimensions <= 0 || !Number.isInteger(newDimensions)) {
        alert("Invalid option! Try again.");
        handleChangeDimensions();
    } else if (!newDimensions) {
        return;
    } else {
        dimensions = newDimensions;
        clearGrid();
        renderGrid(dimensions);
    }
}

function generateRandomColorHex() {
    let symbols = "0123456789ABCDEF";

    let color = "#"
    for (let i = 0; i < 6; i++) {
        color += symbols[(Math.floor(Math.random() * 16))];
    }

    return color;
}

colorsButton.addEventListener("click", () => {
    isColorModeActive = !isColorModeActive;
    
    if (isColorModeActive) {
        colorsButton.textContent = "Disable random colors";
    } else {
        colorsButton.textContent = "Enable random colors";
    }
});

clearButton.addEventListener("click", () => {
    clearGrid();
    renderGrid(dimensions);
});