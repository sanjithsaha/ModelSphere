// Quiz data and logic. Each item: question, 4 options, index of correct option, explanation.
const QS = [
 ['Which activity comes first in the SDLC?', ['Testing', 'Requirements and planning', 'Deployment', 'Maintenance'], 1, 'Every project starts by understanding what is needed and planning the work.'],
 ['What is the main weakness of the Waterfall model?', ['Too many meetings', 'Changes are costly after a stage is finished', 'It has no documentation', 'It cannot be used for any project'], 1, 'Stages are completed in order, so going back is slow and expensive.'],
 ['Which statement fits Agile best?', ['Deliver everything at the end', 'Short cycles with frequent feedback', 'Never change requirements', 'Skip testing to save time'], 1, 'Agile delivers small working increments and adapts to feedback.'],
 ['Who maintains and orders the Product Backlog in Scrum?', ['Scrum Master', 'Product Owner', 'Tester', 'Project sponsor'], 1, 'The Product Owner decides what is most valuable and orders the backlog.'],
 ['Which Scrum event is held every day?', ['Sprint Review', 'Retrospective', 'Daily Scrum', 'Sprint Planning'], 2, 'The Daily Scrum is a short 15-minute sync for the development team.'],
 ['Testing individual functions or classes in isolation is called:', ['Unit testing', 'Acceptance testing', 'System testing', 'Load testing'], 0, 'Unit tests check the smallest testable parts of the code.'],
 ['In a use case diagram, an actor is:', ['A database table', 'Someone or something outside the system that interacts with it', 'A class method', 'A loop in the code'], 1, 'Actors can be people or other systems using the system.'],
 ['In a class diagram, the symbol "-" before an attribute means:', ['Public', 'Protected', 'Private', 'Static'], 2, '+ is public, - is private, # is protected.'],
 ['A sequence diagram mainly shows:', ['Database structure', 'Messages between objects ordered in time', 'Hardware layout', 'Project schedule'], 1, 'It focuses on the order of interactions in a scenario.'],
 ['Which shape represents a decision in an activity diagram?', ['Circle', 'Rectangle', 'Diamond', 'Oval'], 2, 'A diamond has one input and two or more guarded outputs.']
];
let i, score, locked;
const $ = id => document.getElementById(id);
function start() { i = 0; score = 0; $('result').hidden = true; $('quiz').hidden = false; ask(); }
function ask() {
  const [q, o] = QS[i]; locked = false;
  $('count').textContent = `Question ${i + 1} of ${QS.length}`;
  $('bar').style.width = (i / QS.length * 100) + '%';
  $('qt').textContent = q; $('fb').hidden = true; $('next').hidden = true;
  $('opts').innerHTML = o.map((t, k) => `<button class="opt" data-k="${k}">${t}</button>`).join('');
}
$('opts').addEventListener('click', e => {
  const b = e.target.closest('.opt'); if (!b || locked) return; locked = true;
  const k = +b.dataset.k, ans = QS[i][2];
  if (k === ans) score++;
  [...$('opts').children].forEach((x, j) => { x.disabled = true; if (j === ans) x.classList.add('ok'); else if (j === k) x.classList.add('no'); });
  $('fb').textContent = (k === ans ? 'Correct. ' : 'Not quite. ') + QS[i][3]; $('fb').hidden = false;
  $('next').textContent = i === QS.length - 1 ? 'See result' : 'Next question'; $('next').hidden = false; $('next').focus();
});
$('next').addEventListener('click', () => {
  if (++i < QS.length) return ask();
  $('quiz').hidden = true; $('result').hidden = false;
  $('score').textContent = `${score} / ${QS.length}`;
  $('msg').textContent = score >= 8 ? 'Excellent. You know the basics well.' : score >= 5 ? 'Good start. Review the topics you missed.' : 'Keep going. Read the Learn and UML pages, then try again.';
});
$('again').addEventListener('click', start);
start();
