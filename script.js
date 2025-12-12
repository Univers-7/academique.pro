const textElement = document.querySelector('.typing-text');
const texts = ["Data Analyst", "Expert Support IT", "Problem Solver"];
let count = 0; let index = 0; let currentText = ""; let letter = "";

(function type() {
    if (count === texts.length) { count = 0; }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    textElement.textContent = letter;
    if (letter.length === currentText.length) {
        count++; index = 0; setTimeout(type, 2000);
    } else { setTimeout(type, 100); }
}());

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
});
document.querySelectorAll('.project-card').forEach((card) => {
    card.style.opacity = 0; card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});