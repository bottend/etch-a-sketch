const container = document.querySelector(".square-container");
const dimensionsButton = document.querySelector("#dimensions-button");
const colorsButton = document.querySelector("#colors-button");
const clearButton = document.querySelector("#clear-button");

dimensionsButton.addEventListener("click", handleChangeDimensions);
colorsButton.addEventListener("click", () => {
    handleModeChange("COLOR");
});
clearButton.addEventListener("click", () => {
    clearGrid();
    renderGrid(dimensions);
});

function handleModeChange(newMode) {
    if (newMode === activeMode) {
        activeMode = "NORMAL";

        colorsButton.textContent = "Enable random colors";
    } else if (newMode === "COLOR") {
        activeMode = "COLOR";

        colorsButton.textContent = "Disable random colors";
    }
}

function renderGrid(dimensions) {
    for (let i = 0; i < (dimensions ** 2); i++) {
        let square = document.createElement("div");
        square.classList.add("square");

        let squareWidth = container.offsetWidth / dimensions;
        square.style.width = `${squareWidth}px`;

        container.append(square);
    }

    const squares = document.querySelectorAll(".square");

    squares.forEach((square) => {
        square.addEventListener("mouseenter", changeSquareColor);
    });
}

function clearGrid() {
    let square = container.lastElementChild;
    while (square) {
        container.removeChild(square);
        square = container.lastElementChild;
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

function changeSquareColor(event) {
    switch(activeMode) {
        case "NORMAL":
            event.target.style.backgroundColor = "black";
            break;
        case "COLOR":
            event.target.style.backgroundColor = generateRandomColorHex();
            break;
    }
}

function handleChangeDimensions() {
    const newDimensions = Number(prompt("How many squares per side? (1-100)"));

    if (!newDimensions) {
        return;
    } else if (newDimensions > 100 || newDimensions <= 0 || !Number.isInteger(newDimensions)) {
        alert("Invalid option! Try again.");
        handleChangeDimensions();
    } else {
        dimensions = newDimensions;
        clearGrid();
        renderGrid(dimensions);
    }
}

let dimensions = 16;
let activeMode = "NORMAL";
renderGrid(dimensions);