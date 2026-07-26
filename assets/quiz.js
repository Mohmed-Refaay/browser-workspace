// Reveals the answer for each .quiz block when its .reveal-btn is clicked.
// Lessons only need to include the markup — this script wires the behavior.
document.querySelectorAll('.quiz').forEach((quiz) => {
  const btn = quiz.querySelector('.reveal-btn');
  const answer = quiz.querySelector('.answer');
  if (!btn || !answer) return;
  btn.addEventListener('click', () => {
    answer.classList.toggle('shown');
    btn.textContent = answer.classList.contains('shown') ? 'Hide answer' : 'Reveal answer';
  });
});
