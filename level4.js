
const form = document.getElementById('hero-form');
const input = document.getElementById('hero-name');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = input.value.trim();

    if (name === "") {
        feedback.textContent = "Name is required!❌";
        feedback.style.color = "red";
    } else {
        feedback.textContent = "Welcome, " + name + "!✅";
        feedback.style.color = "green";
    }
});