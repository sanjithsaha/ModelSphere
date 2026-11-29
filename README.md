# ModelSphere

A static learning site for Software Engineering and UML: six learn topics, four UML diagrams, a 10-question quiz, dark/light mode and topic search.

## Features
Responsive navigation, theme toggle (saved in LocalStorage), topic search, zoomable Mermaid diagrams that follow the theme, quiz with instant feedback, score and restart.

## Technologies
HTML5, CSS3, vanilla JavaScript, Mermaid.js 10.9.3 (bundled locally at `js/vendor/mermaid.min.js`, loaded only on pages with diagrams). No frameworks, no build step, no CDN.

## Structure
```
ModelSphere/
├── index.html  learn.html  uml.html  practice.html  about.html
├── css/style.css
├── js/main.js  learn.js  uml.js  quiz.js  vendor/mermaid.min.js
├── assets/images/  assets/icons/logo.svg
└── README.md
```


## Customize
- Colors, spacing, fonts: variables at the top of `css/style.css`.
- Learn topics: the `TOPICS` array in `js/learn.js`.
- UML text and Mermaid diagrams: the `D` array in `js/uml.js`.
- Quiz: the `QS` array in `js/quiz.js` (question, four options, correct index, explanation).
- Developer details: bracketed placeholders in `about.html`.
- Pages share the same header and footer markup, so edit nav links in all five HTML files.
