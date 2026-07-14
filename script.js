 let treasure = Math.floor(Math.random() * 3) + 1;
// let treasure = 2;
let gameOver = false;

function check(box) {
    if (gameOver) {
        return;
    }

    if (box == treasure) {
        document.getElementById("result").innerHTML = "Treasure Found 🎉";
        gameOver = true;
    } else {
        document.getElementById("result").innerHTML = "Wrong Box ❌";
    }
}