const countLabel = document.getElementById("countLabel");
const increaseBtn = document.getElementById("increaseBtn");


let count;

function increase() {
    count++;
    countLabel.textContent = count;
}

function decrease() {
    count--;
    countLabel.textContent = count;
}

function reset() {
    count = 0;
    countLabel.textContent = count;
}