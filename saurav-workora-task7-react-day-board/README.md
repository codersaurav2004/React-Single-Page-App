# Day Board — React Single-Page App

**Live app:** Add your deployed Netlify or Vercel URL here after publishing.  
**GitHub repository:** Add your public GitHub repository URL here after pushing.

A simple, responsive task board built with React and Vite for Workora Web Development Task 7.

## Features

- Add tasks with whitespace cleanup and helpful validation.
- Mark tasks as complete or active.
- Delete individual tasks and clear all completed tasks.
- Filter the board by All, Active, and Done.
- Keep tasks after a page refresh using browser `localStorage`.
- Accessible form labels, status messages, checkbox labels, and descriptive delete buttons.

## Component structure

The app is split into seven components:

```text
App
├── Header
├── TaskForm
├── FilterBar
├── TaskList
│   └── TaskItem (one per visible task)
└── Summary
```

- **App** is the parent component. It owns the task array and selected filter with `useState`. It passes data and event-handler functions to its children as props. It saves the task array with `useEffect` whenever the tasks or storage object changes.
- **Header** displays the Day Board heading and does not need props.
- **TaskForm** owns only its input text and validation message. When a valid task is submitted, it calls the `onAdd` prop supplied by App.
- **FilterBar** receives the selected `filter` and `onChange` callback as props. Its buttons tell App which filter to select.
- **TaskList** receives tasks, the selected filter, and the toggle/delete callbacks. It filters the tasks and renders a keyed TaskItem for each visible task.
- **TaskItem** receives one task and the toggle/delete callbacks. A checkbox or Delete click calls the callback with that task's ID; the callback travels back to App, which updates the task state.
- **Summary** receives the task array and `onClearDone`. It shows the number of tasks left and offers a Clear done action when completed tasks exist.

### State and data flow

The task list and filter live in App because multiple child components need them. TaskForm keeps its draft text locally because no other component needs that temporary value. Child components do not edit the task array directly: they call functions passed down from App. App updates state with functional state setters so consecutive changes use the latest task list.

This app does not fetch remote data, so it does not need an API-loading effect. `useEffect` is used to persist task changes to `localStorage`.

## Run locally

Requires Node.js 20.19 or newer.

1. Open this project folder in a terminal.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Run the supplied checks: `node check.mjs`
5. Create a production build: `npm run build`
6. Preview the build: `npm run preview`

## Checks

The supplied automated checker is `check.mjs`. Run it with `node check.mjs`; all 27 checks should pass when the project is installed and complete.

Manual browser checks to perform before submission:
- Add a task, reload the page, and confirm it remains.
- Mark a task done, then test All, Active, and Done filters.
- Delete a task and use Clear done.
- Submit an empty form and confirm the accessible validation message appears.
- Check the layout at desktop and mobile widths.

## Deploy

### Netlify
- Push this project to a public GitHub repository.
- In Netlify, import that repository.
- Set **Build command** to `npm run build` and **Publish directory** to `dist`.
- Deploy, then replace the live-app placeholder at the top of this README with the published URL.

### Vercel
- Import the public GitHub repository in Vercel.
- Use the Vite framework preset, build command `npm run build`, and output directory `dist`.
- Deploy, then add the published URL at the top of this README.

## What I learned

This project helped me practise dividing a React interface into small reusable components and deciding where state should live. I used props to pass data and callbacks between components, and `useEffect` to keep the browser's saved tasks in sync with React state. A useful next step would be adding task editing or optional due dates.
