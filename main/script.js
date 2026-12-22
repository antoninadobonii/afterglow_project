const quotes = [
    "Every memory has a place.",
    "Some moments deserve a room of their own.",
    "Keep what made you who you are."
];
const rand = Math.floor(Math.random() * quotes.length);
document.getElementById('quote').textContent = quotes[rand];

document.addEventListener('click', function(e) {
    const star = document.createElement('span');
    star.textContent = '✸';
    star.style.color = 'rgb(249, 236, 202)';
    star.style.fontSize = '30px';
    star.style.position = 'fixed';
    star.style.left = e.clientX + 'px';
    star.style.top = e.clientY + 'px';
    star.style.pointerEvents = 'none';
    document.body.appendChild(star);
    setTimeout(function() {
        star.remove();        
    }, 500);
});
