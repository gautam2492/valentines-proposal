const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionCard = document.getElementById('questionCard');
const successCard = document.getElementById('successCard'); // Actually I should make sure this ID exists in HTML, I used 'success' ID in my thought but 'successCard' in HTML. Wait, I used 'successCard' in the HTML. But wait, I used `id="success"` in the first thought HTML but `id="successCard"` in the actual `write_to_file` call for HTML. Let me check the previous `write_to_file` output or memory.
// I used `<div class="card hidden" id="successCard">`. Good.

const messages = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Pookie please",
    "Just think about it",
    "If you say no, I'll be sad",
    "I'll be very sad",
    "I'll be very very sad",
    "I'll be very very very sad",
    "Ok fine, I'll stop asking...",
    "Just kidding, please say yes",
    "I'll be so sad",
    "You're breaking my heart ;(",
];

let messageIndex = 0;

function handleNointeraction() {
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    // Increase size
    yesBtn.style.fontSize = `${currentSize * 1.5}px`;
    // width adjusts automatically

    // Change text of No button
    messageIndex = (messageIndex + 1) % messages.length;
    noBtn.textContent = messages[messageIndex];
}

noBtn.addEventListener('click', handleNointeraction);
noBtn.addEventListener('mouseover', handleNointeraction);

yesBtn.addEventListener('click', () => {
    // Hide question, show success
    questionCard.style.display = 'none';
    successCard.classList.remove('hidden');

    // Trigger confetti
    launchConfetti();
});

function launchConfetti() {
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
