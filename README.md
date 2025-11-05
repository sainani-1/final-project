
# Career Assessment Tool (React + Vite)

A simple web-based career guidance platform with two roles:

- **User (Student)**: take a short test, view results, and see career recommendations.
- **Admin**: manage test questions (stored in `localStorage`).

## Quick Start

```bash
# 1) unzip
# 2) install deps
npm install

# 3) run dev server
npm run dev
```

Then open the URL shown in the terminal.

## Project Structure

```
src/
  components/
    Navbar.jsx
    Navbar.css
  data/
    defaultQuestions.js
    careerMap.js
  pages/
    Careers.jsx
    Tests.jsx
    Recommendations.jsx
    Admin.jsx
  styles/
    global.css
  App.jsx
  main.jsx
```

### Notes

- All data is stored in the browser (`localStorage`) so it runs without a backend.
- Admin can add questions and options. For a full system, connect a real database and authentication.
