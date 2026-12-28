const container = document.querySelector(".square-container");

function renderSquares(dimensions) {
    for (let i = 0; i < (dimensions ** 2); i++) {
        let square = document.createElement("div");
        square.classList.add("square");

        let squareWidth = container.offsetWidth / dimensions;
        square.style.width = `${squareWidth}px`;

        container.append(square);
    }
}

let dimensions = 16;
renderSquares(dimensions);

const squares = document.querySelectorAll(".square");

function changeSquareColor(event) {
    event.target.style.backgroundColor = "black";
}

squares.forEach((square) => {
    square.addEventListener("mouseenter", changeSquareColor);
});