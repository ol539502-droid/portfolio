# ashtray

20 small useful projects on one website. 10 in Python, 10 in JavaScript.

React shows the pages. Flask runs the Python projects.

## Start it

You need [Node](https://nodejs.org) and [Python](https://python.org). These commands are for Windows.

The first time:

```
npm install
python -m venv .venv
.venv\Scripts\python -m pip install -r backend/requirements.txt
```

Every time:

```
npm run dev
```

Then open http://localhost:5200. The page changes when you save a file.

| command | what it does |
| --- | --- |
| `npm run dev` | runs React and Python while you work |
| `npm test` | tests the Python projects |
| `npm start` | builds the finished site, and Flask shows it on http://localhost:5000 |

## Where things are

```
backend/          Python
  app.py          gets the form from the page, runs a project, sends the answer
  helpers.py      checks numbers and money
  *.py            one file for each Python project
src/              React
  projects.js     the list of all 20 projects and their texts
  App.jsx         the first page
  ProjectPage.jsx the page of one project
  PythonTool.jsx  the form for Python projects
  js/             one file for each JavaScript project
  style.css       all colors and sizes
```

You can run a Python project without the website:

```
.venv\Scripts\python backend/bill_splitter.py
```

## Add a project

**JavaScript:** make a component in `src/js`, then add it to the list in `src/projects.js`.

**Python:** make a function in `backend` that takes text and returns text. Add it to `PROJECTS` in `backend/app.py` and to the list in `src/projects.js`. The field names in the list must be the same as the names in your function.
