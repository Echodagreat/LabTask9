const minusbtn = document.getElementById("minusbutton");
const plusbtn = document.getElementById("plusbutton");
const coinsdisplay = document.getElementById("coins");
const message = document.getElementById("coinmsg");


let coins = parseInt(coinsdisplay.textContent);

plusbtn.addEventListener("click", function () {
    coins++;
    coinsdisplay.textContent = coins;
});

minusbtn.addEventListener("click", function () {
    if (coins > 0) {
        coins--;
        coinsdisplay.textContent = coins;
    }
});