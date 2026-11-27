# JOBSHOW — Interview Accelerator (React)

React rebuild of `../jobshow_interview_accelerator_platform (1).html`.

Stack: Vite, React 19, React Router, Tailwind CSS 3.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Routes
| Path | View |
|---|---|
| `/` | Home (hero, framework, testimonials, FAQ) |
| `/accelerator` | Packages + 3-step enrollment funnel |
| `/services` | More Services + request modal |
| `/portal` | Client Portal |
| `/cms` | Specialist CMS |

## Structure
- `src/data/`: static content (case studies, packages, services, specialists, seed clients)
- `src/context/ClientsContext.jsx`: shared client state (funnel → CMS → portal)
- `src/context/ToastContext.jsx`: toast notifications
- `src/lib/navigation.js`: `useGo(path, anchor)` navigates and scrolls to a section id
- `src/components/`: Header, Footer, Layout, shared UI
- `src/pages/`: one file per route

State is in memory, as in the original. A page refresh resets it.
