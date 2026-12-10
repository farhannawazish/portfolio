# Portfolio Design Specification — Md Farhan Nawazish

## 1. Visual Direction: Clean Neo-Brutalism
- **85 / 10 / 5 Color Rule:**
  - **85% Neutral Base:** Warm paper cream (`#FAF8F3`) in Light Mode; deep matte charcoal (`#121212`) in Dark Mode. Cards use `#FFFFFF` (Light) and `#1C1C1F` (Dark).
  - **10% Structural Ink:** Crisp `#111827` (Light) and `#F4F4F5` (Dark) for `2px` solid borders, typography, and zero-blur offset drop shadows (`4px 4px 0px`).
  - **5% Signature Accent:** Warm Mustard/Amber (`#F59E0B` / `#FACC15`) for primary buttons, section header pills, and highlights; Mint (`#34D399`) strictly for live/hackathon status pills.
- **Tactile Micro-Interactions:** Buttons and interactive cards shift `2px` toward their shadow on `:hover` and `4px` on `:active` with `box-shadow: none`.
- **Typography:** `Space Grotesk` (headings, `-0.02em` tracking), `Inter` (body/bullets), `JetBrains Mono` (tech pills, handles, status tags).

## 2. Page Architecture & Exact Section Order
1. **Sticky Navbar:** Left text logo `Farhan Nawazish` + bordered `FN` badge (no icons/emojis); center anchor links (`Projects`, `Skills`, `Profiles`, `Milestones`, `Contact`); right **icon-only Light/Dark toggle** + `Resume` CTA button.
2. **Hero Strip:** Rounded Neo-Brutalist container strip with green-dot pill (`Open to SWE / Full-Stack Internships`), bold name (`Md Farhan Nawazish`), role (`Full-Stack Developer · MERN & AI/ML`), 2-line factual bio, primary `View Projects` button, `Download Resume` button, and one-click copy email pill (`mdfarhannawazish@gmail.com`).
3. **MY PROJECTS — Featured Projects Strip:** Left-anchored Neo-Brutalist pill header + 2-column horizontal split cards (`Mandi Sathi`, `Book-Bound`, `AirDeck`, `TaskTrack`). Left side: minimal browser-framed app preview thumbnail; right side: project title, status pill badge, 3–4 concise impact/stack bullets, `Live Demo` button, and `View Code` button.
4. **TECH STACK — Skills Strip:** Left-anchored pill header + 4 bordered category cards (`Frontend`, `Backend`, `Database & Cloud`, `Tools & Linux`) containing `JetBrains Mono` pill badges.
5. **PROFILES — Coding & Social Strip:** Left-anchored pill header + 4 equal cards (`LinkedIn`, `LeetCode`, `GitHub`, `CodeChef`) displaying platform title, uppercase category subtitle, concise highlights, and `@farhannawazish` handle link.
6. **MILESTONES — Education & Achievements Strip:** Left-anchored pill header + 3 cards (`B.Tech CSE (AI & ML)`, `AgriTech Bihar Hackathon — 4th Place Overall`, `Cisco JavaScript Essentials`).
7. **INQUIRY — Contact Me Strip & Footer:** Left-anchored pill header + 2-column split card: left side with `Start a Conversation.`, brief note, email card (`mdfarhannawazish@gmail.com`), and circular social icon buttons (LinkedIn, GitHub, LeetCode, CodeChef); right side with `FULL NAME`, `EMAIL ADDRESS`, `YOUR MESSAGE` inputs and full-width amber `Send Message` button, followed by a clean copyright footer.