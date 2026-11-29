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

## Run locally
Open `index.html` in a browser. If diagrams do not appear in your browser, serve the folder instead: `python -m http.server 8000` and visit http://localhost:8000.

## Deploy on GitHub Pages
1. Create a repository and push the contents of this folder to the `main` branch.
2. Open Settings > Pages, choose "Deploy from a branch", select `main` and `/ (root)`, then Save.
3. Your site appears at `https://<username>.github.io/<repo>/` in a minute or two.

## Customize
- Colors, spacing, fonts: variables at the top of `css/style.css`.
- Learn topics: the `TOPICS` array in `js/learn.js`.
- UML text and Mermaid diagrams: the `D` array in `js/uml.js`.
- Quiz: the `QS` array in `js/quiz.js` (question, four options, correct index, explanation).
- Developer details: bracketed placeholders in `about.html`.
- Pages share the same header and footer markup, so edit nav links in all five HTML files.
