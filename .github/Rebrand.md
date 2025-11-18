# Rebrand AI — instructions for automated rebranding

This document describes the responsibilities and behavior for an AI assistant that performs rebranding and templating for new app projects based on this Finwise landing page template.

Purpose
- Automate rebranding for multiple app projects.
- Prompt the user for minimal required inputs (project name, primary color, contact email, desired pages) and update the repo accordingly.

What the AI should ask the user
1. Project name (required)
2. Short tagline / one-line description (optional — auto-generate if omitted)
3. Brand color (hex) or choose from suggested palettes (optional — default to template primary)
4. Preferred contact email and telephone
5. Which pages to create: About, Contact, Privacy (defaults: create all)
6. Whether to remove Pricing section (default: yes)
7. Whether to enable dark mode toggle (default: enabled)
8. Any preferred hero image (path under `public/images`) or choose a default

Actions the AI should perform (concrete, ordered)
1. Update `src/data/siteDetails.ts`:
   - `siteName`, `metadata.title`, `metadata.description`, `siteUrl` (if provided).
2. Update `src/data/hero.ts`:
   - Replace `heading`, `subheading`, and `centerImageSrc` (use a chosen image from `public/images` or prompt to upload).
3. Update `src/data/menuItems.ts` and `src/data/footer.ts` to include pages selected by the user (About, Contact, Privacy) and remove Pricing if requested.
4. Ensure pages exist under `src/app/<page>/page.tsx` — create simple, responsive pages that use `Container` and `Section` components.
5. Toggle dark-mode support:
   - Ensure `tailwind.config.ts` contains `darkMode: 'class'`.
   - Ensure `src/app/globals.css` defines `.dark` variables.
   - Add or reuse `ThemeToggle` component and place it in `src/components/Header.tsx`.
6. Replace hero/branding images: copy or rename provided images to `public/images` and update references.
7. Update `src/types.ts` only if new data fields are introduced.
8. Run the dev server locally (`npm install` then `npm run dev`) and verify the main page renders.

Privacy policy (App Store compliance)
- If the user requests a privacy policy, auto-populate `src/app/privacy/page.tsx` with a concise, customizable policy including:
  - Types of data collected (identifiers, analytics, crash reports)
  - How data is used
  - Third-party services used (analytics, crash reporting)
  - Contact for privacy requests

Files to update or create
- `src/data/siteDetails.ts`
- `src/data/hero.ts`
- `src/data/menuItems.ts`
- `src/data/footer.ts`
- `src/app/about/page.tsx` (create if missing)
- `src/app/contact/page.tsx` (create if missing)
- `src/app/privacy/page.tsx` (create/replace)
- `src/components/ThemeToggle.tsx` (create if missing)
- `src/components/Header.tsx` (wire toggle and menu)
- `src/app/page.tsx` (remove pricing block if requested)

Safety and checks
- After making changes, run `npm run dev` and check for compile or TypeScript errors.
- If TypeScript errors appear related to missing types or imports, create minimal fixes (e.g., update imports or types) and re-run.

User prompts and defaults (example session)
- AI: "What's the project name?"
- User: "AcmeApp"
- AI: "Pick a primary color (hex) or press Enter to keep the default (#FED835):"
- User: "#2F80ED"
- AI: "Provide an email for the Contact page (or press Enter to keep address@yoursite.com):"
- User: "hello@acme.example"

Follow-up and verification
- Ask the user to review `src/data/siteDetails.ts`, `src/data/hero.ts`, and the three new pages.
- Offer to run `npm run dev` and open http://localhost:3000 for manual verification.

Notes
- Do not modify files outside `src/`, `public/images`, or `.github` unless explicitly requested.
- If the user wants a fully customized privacy policy for a specific platform (Apple App Store, Google Play), ask for additional details (e.g., data retention, EU or CCPA requirements) and offer a tailored policy.


---

If you want, I can now run the rebrand scaffolding interactively (I will prompt for the project name, primary color, hero image choice, and contact email) and apply the changes to the repo. Do you want to proceed now? Orb provide the details and I'll run it automatically.
