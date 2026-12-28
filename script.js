const container = document.querySelector(".container");

let dimensions = 16;

function renderSquares(dimensions) {
    for (let i = 0; i < (dimensions ** 2); i++) {
        let square = document.createElement("div");
        square.classList.add("square");

        let squareWidth = container.offsetWidth / dimensions;
        square.style.width = `${squareWidth}px`;

        container.append(square);
    }
}

renderSquares(dimensions);