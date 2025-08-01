function showToast(backgroundColor) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = 'This is a toast notification!';
    toast.style.backgroundColor = backgroundColor;
    document.getElementById('toast-container').appendChild(toast);

    setTimeout(function() {
        toast.remove();
    }, 3000);
}

function getRandomColor() {
    const colors = ['#e63946', '#4f772d', '#fb8b24', '#62b6cb'];

    if (shownColors.length === colors.length) {
        shownColors = [];
    }

    const availableColors = colors.filter(color => !shownColors.includes(color));

    const randomIndex = Math.floor(Math.random() * availableColors.length);
    const selectedColor = availableColors[randomIndex];

    shownColors.push(selectedColor);

    return selectedColor;
}

let shownColors = [];

document.getElementById('show-toast').addEventListener('click', function() {
    const randomColor = getRandomColor();
    showToast(randomColor);
});
