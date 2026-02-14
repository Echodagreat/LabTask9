const door1 = document.getElementById("door1");
const door2 = document.getElementById("door2");
const door3 = document.getElementById("door3");
const result = document.getElementById("result");

function checkDoor(selectedDoor) {
    if (selectedDoor === 2) {
        result.innerHTML =
            '<i class="bi bi-trophy-fill me-2 text-success"></i> You found the treasure! <i class="bi bi-check-circle-fill"></i>';
        result.style.color = "green";
    } else {
        result.innerHTML =
            '<i class="bi bi-x-circle-fill me-2 text-danger"></i> Wrong door! Try again.';
        result.style.color = "red";
    }
}

door1.addEventListener("click", function () {
    checkDoor(1);
});

door2.addEventListener("click", function () {
    checkDoor(2);
});

door3.addEventListener("click", function () {
    checkDoor(3);
});
