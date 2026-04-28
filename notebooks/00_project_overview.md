# Resume-Radar Learning Notebook: 00 - Project Overview

Welcome to the internal learning log for Resume-Radar! This document explains the foundational concepts behind the technologies we are using.

## Section 1 — What is a full-stack web application?
A full-stack web application is software that combines two distinct parts:
1. **The Frontend (Client)**: This is what the user sees and interacts with in their web browser (Chromium, Safari). It consists of layouts, buttons, text inputs, and animations.
2. **The Backend (Server)**: This runs on a separate machine, far away from the user. It handles the heavy lifting: communicating with databases, running complex AI algorithms, securely storing passwords, and managing business logic.
3. **The API (Application Programming Interface)**: The "bridge" between the two.
> **Analogy**: Imagine you are at a restaurant. The frontend is the **waiter** — taking your order and presenting the food nicely. The backend is the **kitchen** — preparing the meal, managing ingredients. The API is the **menu and ordering system** — it’s the standard contract that allows the waiter to request a dish from the kitchen and bring it back to you.

## Section 2 — Why React + Vite?
- **React**: A popular JavaScript library for building user interfaces. Instead of writing one massive HTML page, React lets us build reusable UI components (like a `Button` or `Navbar`). It uses **JSX**, which is a special syntax that lets us write HTML-like code directly inside our JavaScript files, making component logic much easier to organize.
- **Vite**: The build tool that powers our frontend development environment. In the past, people used `create-react-app` (built on Webpack), which was painfully slow. Vite starts the local development server almost instantly because it leverages native browser features to load code without bundling it first.

## Section 3 — Why FastAPI (Python)?
An **API Framework** is a tool that provides the structure to receive API requests and send responses over the internet. So why use **Python** for the backend?
Since our application is an AI-powered Applicant Tracking System, it requires robust Machine Learning capabilities. Python's ecosystem is unparalleled here (it has `scikit-learn`, `numpy`, and `spacy`).
- **FastAPI**: It is a modern, fast (high-performance) framework for Python APIs. You write simple Python functions, and FastAPI automatically converts them into endpoints accessible over HTTP. It also automatically generates a beautiful interactive API documentation page at `/docs`.

## Section 4 — What are CSS custom properties (variables)?
Using variables in CSS allows us to define a value once and reuse it anywhere.
```css
:root {
  --primary: #07538E;
}
```
When we type `background-color: var(--primary);`, we are referencing that exact blue color. 
**Why not hardcode hex values like `#07538E` everywhere?** 
Because if we decide our brand needs a different shade of blue next year, we only have to change it in one highly central place (`globals.css`). It ensures absolute consistency across hundreds of UI components and makes light/dark mode implementations trivial.

## Section 5 — What is React Router?
In traditional websites, clicking a link forces the browser to request entirely new HTML from the server, causing a blank screen flash (a full page reload).
**Client-side routing (React Router)** changes this. When the user clicks a link, React Router intercepts the click, instantly hides the current content, and swaps in the code for the new "page", without ever talking to the server!
- **Route**: A mapping between a URL path and a visual React component.
- **Path**: What shows up in the browser URL bar (e.g., `/dashboard`).
- **Component**: The particular piece of the React application shown for that path.

## Section 6 — What is a `.env` file?
A `.env` file stands for "Environment Variables."
It is used to store application secrets, like the Huge Face AI token, Database URLs, and secure JSON Web Token (JWT) keys. 
**Crucially, this file is NEVER committed to GitHub or shared publicly.** If an API key is committed, malicious actors scan GitHub instantly and can use your key to rack up massive bills. The `.env` file keeps the keys safely isolated in your local development environment. The `python-dotenv` package knows how to read these hidden variables directly into application memory.

## Section 7 — What is CORS?
**CORS (Cross-Origin Resource Sharing)** is a security feature enforced by web browsers. 
By default, the *same-origin policy* prevents our frontend (running on `localhost:5173`) from making network requests to our backend (running on a different port, `localhost:8000`). The browser assumes this is a malicious attack.
To fix this, our backend uses a CORS middleware to explicitly tell the browser: *"It's okay! `localhost:5173` is my trusted friend, let them send me data."*

---

## Section 8 — Extra: State Management with Zustand
As apps grow, data (state) becomes complex. If a user logs in, the `Navbar` needs to show their avatar, the `Dashboard` needs their user ID, and the `Sidebar` needs their name. Passing this data down through layers of components manually is called "prop-drilling."
**Zustand** is a lightweight global state manager. It acts as a single, centralized "cloud" for data within the browser. Any component, no matter where it is, can instantly read from or update the Zustand store directly.

## Section 9 — Extra: Creating Custom UI Libraries
Instead of installing bulky, generic UI packages (like Material UI), we are creating our own **UI Atoms** (`Button.jsx`, `Input.jsx`).
By building components from scratch and tying them purely to our global CSS variables, we ensure our app looks exactly like our intended premium brand (the Ocean/Teal/Blue aesthetic), rather than a cookie-cutter template. Tailwind CSS can be integrated seamlessly to speed up layout generation while strictly conforming to our atoms.
