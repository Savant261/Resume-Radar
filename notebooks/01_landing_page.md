# Resume-Radar Learning Notebook: 01 - Landing Page Architecture

Welcome to the internal learning log focusing on High-Converting B2B UI techniques and WebGL integrations.

## 1. React Three Fiber & Shaders
In our Hero section, we replaced standard CSS gradients with `@shadergradient/react`, which renders underneath our standard React DOM using WebGL (via `three.js` and `@react-three/fiber`).
**Why is this better?**
CSS gradients are flat and calculated by the browser's slow 2D engine. WebGL offloads rendering directly to the user's GPU. By passing a complex mathematical shader function to the GPU, we can create constantly mutating, dynamic 3D noise patterns. This results in a premium, fluid texture that would otherwise stutter instantly if attempted with heavy CSS DOM manipulation. It signals to HR Directors instantly that this is an incredibly modern, high-tech platform without us having to write "We are high tech".

## 2. The B2B Copy Principle
Notice how the term "Vector Embeddings" is entirely absent.
When targeting HR Directors, talking about algorithms kills conversion. Instead, the page architecture relies on the **"Show, Don't Tell"** principle combined with **Scannable Depth**:
- We use highly contrasting semantic badges (`var(--success)` vs `var(--danger)`) to tell a quick visual story about "Missing Keywords" vs "Real Matches".
- We emphasize the *Hidden Cost* (75% rejected, manual hours wasted) instead of the technical mechanics. 

## 3. Sticky Scroll Mechanics
In the **Feature Deep Dive**, we utilize CSS `position: sticky` alongside standard grid architecture to build a **Bento Presentation**.
- While the Right column (the complex mockups) scrolls naturally as part of the document flow, the Left column (the value proposition) sticks inside its parent container (`top-32`).
- This layout holds the core messaging completely static in the user's peripheral vision while they process the rich, animated mockups flowing by. High-velocity visual information combined with static textual anchoring prevents cognitive overload.

## 4. Micro-Interactions (The Terminal CTA)
At the bottom of the page, the CTA isn't just a standard email input box—it's styled like a sleek code terminal.
**The Interaction Design:**
When empty, the button reads "Analyze Intent" and blends into the background. The second the user types a single character (tracked via standard React `useState`), the button aggressively inflates with a `box-shadow` of `var(--cyan)` and changes text to "Find Matches Now".
This transition psychologically rewards the user for interacting with the form, drastically increasing the likelihood they will complete the action.
