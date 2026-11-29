// UML content. Diagrams are Mermaid source strings (edit to change examples).
const D = [
 { id: 'usecase', name: 'Use Case Diagram',
   def: 'Shows what a system does from the user\'s point of view: who uses it and which goals they can achieve.',
   parts: ['Actors (people or external systems)', 'Use cases (goals, drawn as ovals)', 'System boundary (the box)', 'Relationships: include and extend'],
   purpose: 'Agree on requirements with non-technical stakeholders.',
   ex: 'Online library: members search and borrow books; a librarian manages the catalogue.',
   how: 'Read from an actor to the ovals it touches. Everything inside the box is the system. Dashed arrows show a use case that always (include) or sometimes (extend) adds another.',
   src: `flowchart LR
 M([Member]) --- A
 M --- B
 L([Librarian]) --- C
 subgraph S[Library System]
  A((Search Book))
  B((Borrow Book))
  C((Manage Catalogue))
  V((Check Membership))
 end
 B -. include .-> V` },
 { id: 'class', name: 'Class Diagram',
   def: 'Shows the classes in a system, their attributes and methods, and how they relate.',
   parts: ['Class box: name, attributes, methods', 'Visibility: + public, - private', 'Associations with multiplicity (1, 0..*)', 'Inheritance and composition'],
   purpose: 'Plan the static structure of the code before writing it.',
   ex: 'Library: a Member can have many Loans, and each Loan is for one Book.',
   how: 'Read each box top to bottom: name, data, behaviour. Lines show relationships; the numbers at the ends say how many objects take part.',
   src: `classDiagram
 class Member{
  -String name
  -int id
  +borrow(Book) Loan
 }
 class Loan{
  -Date dueDate
  +extend() void
 }
 class Book{
  -String title
  -boolean available
  +isAvailable() boolean
 }
 Member "1" --> "0..*" Loan : makes
 Loan "*" --> "1" Book : for` },
 { id: 'sequence', name: 'Sequence Diagram',
   def: 'Shows how objects exchange messages over time to complete one scenario.',
   parts: ['Lifelines (vertical dashed lines)', 'Messages (arrows, top to bottom in time order)', 'Activation bars', 'Alt/loop fragments'],
   purpose: 'Describe the order of interactions in a use case.',
   ex: 'A student logs in to a portal.',
   how: 'Time runs downward. Follow the arrows in order; solid arrows are requests and dashed arrows are replies.',
   src: `sequenceDiagram
 actor S as Student
 participant UI as Web Page
 participant API as Server
 participant DB as Database
 S->>UI: Enter ID and password
 UI->>API: login request
 API->>DB: find user
 DB-->>API: user record
 alt valid password
  API-->>UI: success token
  UI-->>S: show dashboard
 else invalid
  API-->>UI: error
  UI-->>S: show error message
 end` },
 { id: 'activity', name: 'Activity Diagram',
   def: 'Models the flow of activities in a process, including decisions and parallel work.',
   parts: ['Start and end nodes', 'Actions (rounded boxes)', 'Decisions (diamonds)', 'Fork and join for parallel work'],
   purpose: 'Document workflows and business logic step by step.',
   ex: 'Placing an online order with a payment check.',
   how: 'Start at the filled circle and follow the arrows. At a diamond, pick the branch that matches the answer.',
   src: `flowchart TD
 s((Start)) --> a[Add items to cart]
 a --> b[Enter address and pay]
 b --> c{Payment OK?}
 c -- Yes --> d[Confirm order]
 c -- No --> e[Show error]
 e --> b
 d --> f[Ship order]
 f --> z(((End)))` }
];
const tabs = document.getElementById('tabs'), box = document.getElementById('panels');
tabs.setAttribute('role', 'tablist');
tabs.innerHTML = D.map((d, i) => `<button role="tab" id="t-${d.id}" aria-controls="p-${d.id}" aria-selected="${i === 0}">${d.name}</button>`).join('');
box.innerHTML = D.map((d, i) => `<section role="tabpanel" id="p-${d.id}" aria-labelledby="t-${d.id}" ${i ? 'hidden' : ''}>
 <h2>${d.name}</h2><div class="cols"><div>
 <p>${d.def}</p><h3>Main components</h3><ul>${d.parts.map(p => `<li>${p}</li>`).join('')}</ul>
 <h3>Purpose</h3><p>${d.purpose}</p><h3>How to read it</h3><p>${d.how}</p></div>
 <figure class="fig"><div class="tools" aria-label="Zoom"><button data-z="-1" aria-label="Zoom out">−</button><button data-z="0">Reset</button><button data-z="1" aria-label="Zoom in">+</button></div>
 <div class="diagram" data-src="${d.src.replace(/"/g, '&quot;')}" role="img" aria-label="${d.name}: ${d.ex}">Loading diagram…</div><figcaption>Example: ${d.ex}</figcaption></figure></div></section>`).join('');

function open(id) {
  D.forEach(d => { document.getElementById('p-' + d.id).hidden = d.id !== id; document.getElementById('t-' + d.id).setAttribute('aria-selected', d.id === id); });
  renderDiagrams();
}
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { open(b.id.slice(2)); history.replaceState(null, '', '#' + b.id.slice(2)); } });
tabs.addEventListener('keydown', e => { // arrow-key navigation between tabs
  const b = [...tabs.children], i = b.indexOf(document.activeElement), k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (k && i > -1) { const n = b[(i + k + b.length) % b.length]; n.focus(); n.click(); }
});
// Zoom: scale the SVG width inside its scrollable frame
box.addEventListener('click', e => {
  const b = e.target.closest('[data-z]'); if (!b) return;
  const fig = b.closest('figure'), dg = fig.querySelector('.diagram'), svg = dg.querySelector('svg'); if (!svg) return;
  let z = +(dg.dataset.zoom || 1); z = b.dataset.z === '0' ? 1 : Math.min(3, Math.max(.6, z + .25 * +b.dataset.z));
  dg.dataset.zoom = z; svg.style.width = z * 100 + '%'; svg.style.maxWidth = 'none';
});
if (D.some(d => d.id === location.hash.slice(1))) open(location.hash.slice(1));
