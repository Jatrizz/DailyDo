// select button and paragraph
const button = document.getElementById('changeBtn');
const message = document.getElementById('message');

// add click event
button.addEventListener('click', () => {
    message.textContent = "You clicked the button!";
    message.style.color = "green";
});