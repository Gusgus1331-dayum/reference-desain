# Campus OS — UI/UX Reference

A responsive campus portal dashboard reference for student-facing use, with a working light/dark theme toggle.

## Files
- `index.html` — dashboard layout and sample content
- `style.css` — visual tokens, responsive layout, components, and hover states
- `app.js` — theme switching with localStorage persistence

## Run
Open `index.html` in a modern browser. Google Fonts are loaded online; fallback fonts are included.

## Design system
- Navy-led interface: dark navy sidebar, top navigation and key dashboard surfaces.
- Warm cream is a supporting surface/accent, not the dominant page background.
- Calm rose highlights selected navigation, important cues, and interactive states.
- Rounded typography: Nunito Sans / Plus Jakarta Sans.
- Theme toggle switches light/dark and remembers the selected theme in localStorage.

## Important implementation note
This is a static visual prototype with illustrative/sample academic data. Before production, replace sample profile, schedule, GPA, announcements, deadlines, and poster content with authenticated role-based data. Student and lecturer dashboards should use permission-checked server-side data; never rely on hiding UI elements alone for authorization.
