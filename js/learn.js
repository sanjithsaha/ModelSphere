// Learning topics (edit this array to change content) + live search
const TOPICS = [
  { id: 'intro', title: 'Introduction to Software Engineering',
    summary: 'Software engineering applies engineering discipline (planning, design, testing, maintenance) to building software that is reliable, affordable and easy to change.',
    points: ['It covers the whole product life, not only coding.', 'Main concerns: requirements, design, quality, cost and time.', 'Teams, not individuals, build most real systems.'],
    example: 'A hospital app is not just screens. Engineers gather needs from nurses, design for safety, test every release and keep fixing it for years.' },
  { id: 'sdlc', title: 'Software Development Life Cycle (SDLC)',
    summary: 'The SDLC is the sequence of stages a project passes through: planning, requirements, design, implementation, testing, deployment and maintenance.',
    points: ['Each stage produces a deliverable, such as an SRS or a design document.', 'Models like Waterfall and Agile arrange these stages differently.', 'Fixing a mistake costs more the later it is found.'],
    example: 'A university portal: plan the budget, ask students what they need, design the screens, build, test, launch, then fix bugs after launch.' },
  { id: 'waterfall', title: 'Waterfall Model',
    summary: 'Waterfall completes each stage fully before the next one starts, flowing in one direction like a waterfall.',
    points: ['Strengths: simple, well documented, easy to manage.', 'Weakness: changes are expensive once a stage is closed.', 'Best when requirements are stable and clear.'],
    example: 'Building firmware for a medical device with fixed regulations: requirements are frozen first, then design, code and test follow in order.' },
  { id: 'agile', title: 'Agile Methodology',
    summary: 'Agile builds software in short cycles, delivers working increments often and welcomes changing requirements.',
    points: ['Values people, working software, customer collaboration and responding to change.', 'Feedback arrives every few weeks, not at the end.', 'Needs close communication with the customer.'],
    example: 'A food delivery startup releases a basic ordering screen first, watches how users behave, then adds tracking and offers in later cycles.' },
  { id: 'scrum', title: 'Scrum Framework',
    summary: 'Scrum is the most popular Agile framework. Work happens in fixed sprints of 1 to 4 weeks with defined roles and meetings.',
    points: ['Roles: Product Owner, Scrum Master, Development Team.', 'Artifacts: Product Backlog, Sprint Backlog, Increment.', 'Events: Sprint Planning, Daily Scrum, Sprint Review, Retrospective.'],
    example: 'In a 2-week sprint the team picks 8 backlog items, meets 15 minutes daily, shows the result in the review and improves its process in the retrospective.' },
  { id: 'testing', title: 'Software Testing',
    summary: 'Testing checks that software meets requirements and finds defects before users do.',
    points: ['Levels: unit, integration, system and acceptance testing.', 'Black-box tests check behaviour; white-box tests check code paths.', 'Testing shows bugs exist; it cannot prove there are none.'],
    example: 'For a login page: a unit test checks password validation, an integration test checks the database lookup, an acceptance test lets a real user sign in.' }
];
const list = document.getElementById('topics'), q = document.getElementById('q'), none = document.getElementById('none');
const li = t => `<article class="topic" id="${t.id}"><h3>${t.title}</h3><p>${t.summary}</p><ul>${t.points.map(p => `<li>${p}</li>`).join('')}</ul><p class="key"><strong>Example:</strong> ${t.example}</p></article>`;
function show(term) {
  const k = term.trim().toLowerCase();
  const r = TOPICS.filter(t => !k || JSON.stringify(t).toLowerCase().includes(k));
  list.innerHTML = r.map(li).join('');
  none.hidden = r.length > 0;
}
q.addEventListener('input', e => show(e.target.value));
show('');
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
