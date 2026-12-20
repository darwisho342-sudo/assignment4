# Task Dashboard

A browser-only task dashboard built with HTML, CSS and vanilla JavaScript. Load the simulated tasks, then toggle or delete them.

## Run

Serve the folder with a local HTTP server so the browser can load the JavaScript modules. For example, if Python is installed, run this command from the project folder.

```sh
python -m http.server 8000
```

Open http://localhost:8000 and select **Load Tasks**. Loading again restores the original sample tasks.

## File organization

- `index.html` defines the dashboard and status area.
- `styles.css` styles tasks and marks completed titles with a line through them.
- `taskManager.js` defines `Task` and `TaskManager`.
- `api.js` returns a Promise that resolves after 1.5 seconds.
- `main.js` loads and parses the task data, creates task elements and handles actions.
