// Лічильник
let counter = 0;
const counterValue = document.getElementById('counterValue');

document.getElementById('incrementBtn').addEventListener('click', () => {
    counter++;
    counterValue.textContent = counter;
});

document.getElementById('decrementBtn').addEventListener('click', () => {
    counter--;
    counterValue.textContent = counter;
});

document.getElementById('resetBtn').addEventListener('click', () => {
    counter = 0;
    counterValue.textContent = counter;
});