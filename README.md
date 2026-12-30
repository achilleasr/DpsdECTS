<!-- https://github.com/user-attachments/assets/7ab01ba0-1441-4151-9ece-6c6c85e2da2b -->
# ECTS Calculator & Schedule Planner
 
A web tool for undergraduate students of the Department of Product and Systems Design Engineering (DPSDE), University of the Aegean, to plan their path to graduation.
 
**Live website:** [dpsde.netlify.app](https://dpsde.netlify.app/)
 
## Why this exists
 
Graduating requires **300 ECTS credits**, plus other conditions that are easy to lose track of. This tool puts your courses in one place, so you can plan ahead instead of finding a problem in your final semester.
 
## Features
 
- **ECTS tracker:** select courses, or a whole semester at once, and follow your total towards 300.
- **What's left:** see the mandatory courses you're still missing and check the direction rule (Studio 7 plus 4 courses in your main direction, 2 in each of the other two).
- **Timetable:** add this semester's courses to a weekly schedule.
- **PDF export:** save the timetable through your browser's print dialog.
- **Works on phones** as well as desktop.
 
The timetable currently holds the spring 2022–23 schedule.
 
## Running it locally
 
```bash
npm install
npm run dev
```
 
Then open http://localhost:3000.
 
## Tech stack
 
- [Next.js](https://nextjs.org/) (Pages Router), [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- CSS Modules and [Material UI icons](https://mui.com/material-ui/material-icons/)
- Course and timetable data stored as JavaScript modules, generated from the university's Excel sheets with Python and pandas
- Deployed on Netlify


