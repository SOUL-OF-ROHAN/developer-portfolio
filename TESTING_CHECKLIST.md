# Quality Assurance & Testing Checklist

Use this comprehensive QA checklist to verify that your developer portfolio delivers an elite, accessible, and recruiter-ready experience prior to sending links to hiring managers.

---

## 📱 1. Responsive & Cross-Browser Layout Testing

| Test Case | Target Resolution | Expected Behavior | Status |
| :--- | :--- | :--- | :---: |
| **Mobile Portrait** | 375px &times; 667px (iPhone SE) | Navigation collapses to hamburger toggle; hero stacks vertically; touch hit-targets &ge; 44px; no horizontal overflow. | [ ] |
| **Mobile Modern** | 390px &times; 844px (iPhone 13/14) | Crisp typography scaling via `clamp()`; terminal card renders cleanly below hero text. | [ ] |
| **Tablet Portrait** | 768px &times; 1024px (iPad) | 2-column grids adapt to comfortable spacing; cards remain scannable without clipping. | [ ] |
| **Desktop Standard** | 1280px &times; 800px (MacBook / Laptop) | Full sticky navigation with gold hover indicator line; hero 2-column grid; terminal card code preview. | [ ] |
| **Ultra-Wide** | 1920px &times; 1080px (FHD / QHD) | Max container width constraint (`1200px`) keeps content centered with elegant margins. | [ ] |
| **Cross-Browser** | Chrome, Firefox, Safari, Edge | SVGs render sharply, flexbox/grid alignments match identically across rendering engines. | [ ] |

---

## ♿ 2. Accessibility (WCAG 2.1 AA) & Keyboard Navigation

| Test Case | Execution Steps | Expected Outcome | Status |
| :--- | :--- | :--- | :---: |
| **Skip-to-Content Link** | Load page, press `Tab` once from address bar. | A visible gold skip link appears at top-left. Pressing `Enter` jumps directly to `<main id="main-content">`. | [ ] |
| **Keyboard Tab Order** | Press `Tab` continuously through the whole page. | Focus ring (`outline: 2px solid var(--gold-light)`) visibly highlights all links, buttons, and inputs in logical order. | [ ] |
| **Mobile Drawer Trap** | Open mobile menu on small viewport, press `Tab`. | Focus remains trapped inside the drawer; pressing `Escape` closes the menu and returns focus to the toggle button. | [ ] |
| **Feedback Modal Trap** | Trigger contact form validation modal, press `Tab`. | Focus is constrained inside the modal; pressing `Escape` or clicking the overlay closes the dialog. | [ ] |
| **Color Contrast Ratios** | Audit with Chrome DevTools or axe Accessibility. | Text `#F2F4F8` on `#0A0B10` achieves &gt; 15:1; Gold `#D4AF37` / `#F5D77F` achieves &gt; 4.5:1 on dark surfaces. | [ ] |
| **Screen Reader Semantics** | Test with NVDA, JAWS, or VoiceOver. | Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) announced correctly; form labels linked via `for`/`id`. | [ ] |

---

## 🏃 3. Reduced-Motion Mode Verification

| Test Case | Execution Steps | Expected Outcome | Status |
| :--- | :--- | :--- | :---: |
| **Emulate Reduced Motion** | In Chrome DevTools: `Ctrl+Shift+P` &rarr; type `Rendering` &rarr; select `Emulate CSS media feature prefers-reduced-motion: reduce`. | All transform zooms on hover stop immediately; status dot animation stops pulsing; transitions evaluate to 0.01ms. Content remains completely legible. | [ ] |

---

## 📝 4. Contact Form & Recruiter UX Validation

| Test Case | Input Values | Expected Behavior | Status |
| :--- | :--- | :--- | :---: |
| **Empty Submission** | Leave all fields blank, click "Send Message". | Form submission blocked; inline error alerts appear for Name, Email, Subject, and Message; focus moves to Name. | [ ] |
| **Short Name** | Enter `"A"` in Name field, tab out. | Field marked invalid; error: *"Please enter your name (at least 2 characters)"*. | [ ] |
| **Invalid Email Pattern** | Enter `"recruiter@company"` without TLD. | Field marked invalid; error: *"Please enter a valid email address"*. | [ ] |
| **Short Message** | Enter `"Hello"` (&lt; 10 characters). | Field marked invalid; error: *"Please write a detailed message (at least 10 characters)"*. | [ ] |
| **Valid Submission** | Fill realistic details, click "Send Message". | Confirmation modal displays with honest static hosting disclosure; Mailto button pre-populates with subject and body. | [ ] |
| **One-Click Email Copy** | Click any "Copy Direct Email" button. | Clipboard receives email address; button temporarily updates to *"Email Copied! ✓"*. | [ ] |
| **Direct Mailto Action** | Click "Open in Mail App". | Default OS email client opens with recipient address pre-filled. | [ ] |

---

## 🗂️ 5. Project Case Studies & Filtering

| Test Case | Action | Expected Outcome | Status |
| :--- | :--- | :--- | :---: |
| **Default State** | Load page, view Case Studies section. | "All Projects (4)" filter button is active; all 4 cards are visible with tech tags and links. | [ ] |
| **Filter by Category** | Click "Full-Stack", "Systems & Algorithms", or "Tools & DevOps". | Active tab indicator updates; cards not matching selected category are hidden; matching cards display cleanly. | [ ] |
| **External Repo / Demo Links** | Click GitHub code or demo button. | Links open in a new tab with `target="_blank"` and `rel="noopener noreferrer"`. | [ ] |

---

## 📄 6. Resume & Print Stylesheet

| Test Case | Action | Expected Outcome | Status |
| :--- | :--- | :--- | :---: |
| **PDF Download** | Click "Resume (PDF)" button in header or hero. | Browser prompts download of `[Your_Name]_Resume.pdf` (or opens PDF viewer). | [ ] |
| **View in New Tab** | Click "View in New Tab" in dedicated resume card. | PDF opens in fresh browser tab. | [ ] |
| **Browser Print Preview** | Press `Ctrl + P` (or `Cmd + P`). | Print preview applies `@media print`: dark background stripped, text renders in crisp black ink, navigational chrome hidden. | [ ] |

---

## 🔍 7. SEO, Social Previews & Performance

| Test Case | Tool / Step | Target Metric | Status |
| :--- | :--- | :--- | :---: |
| **Lighthouse Audit** | Chrome DevTools &rarr; Lighthouse &rarr; Desktop/Mobile. | Performance: 95&ndash;100; Accessibility: 95&ndash;100; Best Practices: 100; SEO: 100. | [ ] |
| **Google Rich Results** | Paste URL into [Google Rich Results Test](https://search.google.com/test/rich-results). | Valid JSON-LD `Person` entity recognized with zero errors. | [ ] |
| **404 Routing** | Request `http://localhost:8000/404.html` or invalid URL. | Custom 404 page renders with matching charcoal/gold aesthetic and working return buttons. | [ ] |
| **Zero Heavy Dependencies** | Inspect Network tab. | Pure vanilla stack: total JavaScript payload &lt; 15 KB uncompressed; zero third-party framework overhead. | [ ] |
