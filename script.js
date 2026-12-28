window.onload = function () {

    var count = 0;

    var appendCount = document.getElementById("count");

    var buttonIncrease = document.getElementById("button-increase");
    var buttonDecrease = document.getElementById("button-decrease");
    var buttonReset = document.getElementById("button-reset");

    buttonIncrease.onclick = function () {
        count++;

        appendCount.textContent = count;
    };

    buttonDecrease.onclick = function () {
        count--;

        appendCount.textContent = count;
    };

    buttonReset.onclick = function () {

        count = 0;

        appendCount.textContent = count;
    };

}
