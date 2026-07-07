# Task Manager — README

---

## 📌 Overview

A **vanilla JavaScript Task Manager** built as a DOM Manipulation assignment. No frameworks, no libraries — pure HTML, CSS, and JavaScript. Every task card is created dynamically using `createElement()`, every button works through event delegation, and everything persists via `localStorage`.

---

## 🗂️ Project Structure

```
Task-Manager/
│
├── index.html      → App structure & all sections
├── task.css        → Styling, dark/light theme
├── task.js         → All logic (DOM, events, storage)
└── README.md       → This file
```

---

## ✅ Features

**Core**
- Add tasks with title + category
- Edit tasks inline (click edit → type → Enter)
- Mark tasks complete / undo
- Delete individual tasks
- Dark / Light mode toggle (persists on reload)
- All tasks saved in `localStorage` (survive page refresh)

**Bonus**
- 🔍 Search tasks by title (live, as you type)
- 🏷️ Filter tasks by category
- 📊 Pending & Completed counters (live)
- 🗑️ Clear All button with confirmation

---

## 🧠 Concepts Demonstrated

### 01 — Dynamic DOM Creation
Every task card is built 100% in JavaScript — not hardcoded in HTML.
```js
const card = document.createElement("div")
card.appendChild(document.createTextNode(task.title))
const fragment = document.createDocumentFragment()
```

### 02 — Attributes vs Properties
Interactive demo in Section 03 shows the difference live:
```js
input.value                  // Property — live, updates as you type
input.getAttribute("value")  // Attribute — static, original HTML value

setAttribute() / removeAttribute() / hasAttribute() / dataset
```

### 03 — Event Delegation
One single listener on the parent `#taskcon` handles **every** Edit, Complete, and Delete button — including cards added in the future.
```js
taskcon.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]")
    // handles edit / complete / delete
})
```

### 04 — Event Bubbling & Capturing
Live demo in Section 04 — click the Child Button and watch the log:
```
📦 CAPTURE → Grandparent    (top-down, 3rd arg = true)
📦 CAPTURE → Parent
📦 CAPTURE → Child
🫧 BUBBLE  ← Child          (bottom-up, default)
🫧 BUBBLE  ← Parent
🫧 BUBBLE  ← Grandparent
```

### 05 — Browser Rendering Pipeline
Visual diagram showing how browser converts code to pixels:
```
HTML → Parsing → Tokenization → DOM Tree
CSS  →                        → CSSOM Tree
              DOM + CSSOM     → Render Tree → Layout → Paint → Composite
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, flexbox) |
| Logic | Vanilla JavaScript (ES6+) |
| Storage | localStorage API |
| Build Tool | None — open directly in browser |

---

## 🚀 How to Run

```bash
# Option 1 — Direct
Just open index.html in any browser. Done.

# Option 2 — VS Code Live Server
Right click index.html → Open with Live Server

# Option 3 — Deploy
Drag the folder into Netlify drop → live URL in 30 seconds
```

---

## 👨‍💻 Author

Built by **Yash** — BCA Student, Uttaranchal University
Self-taught full-stack developer focused on AI & agentic systems.

> *"Khud likha, khud debugged, khud seekha."*

---
