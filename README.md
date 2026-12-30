
# ECTS Calculator & Schedule Planner

A web tool for undergraduate students of the Department of Product and Systems Design Engineering (DPSDE), University of the Aegean, to plan their path to graduation.

**Live Website:** [dpsde.netlify.app](https://dpsde.netlify.app/)

## Demo

https://github.com/user-attachments/assets/7ab01ba0-1441-4151-9ece-6c6c85e2da2b

## Why this exists

Graduating requires **300 ECTS credits** plus several prerequisite conditions that are easy to lose track of.
Instead of manually noting down and figuring out by yourself this tool shows everything you need to pick courses so you can plan ahead instead of discovering a problem in your final semester.

## Features

- **Graduation tracker:** select the courses you plan to take and see your running ECTS total against the 300 credit requirement.
- **Prerequisite feedback:** instant feedback on whether your selection meets the graduation conditions.
- **Semester planner:** build your plan for the current semester.
- **PDF export:** download your weekly timetable as a PDF.

## Tech stack

- [Next.js](https://nextjs.org/) (Pages Router) with [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Material UI icons](https://mui.com/material-ui/material-icons/) (`@mui/icons-material`)
- CSS Modules for styling (with `styled-jsx` for a few global styles)
- Browser print API (`window.print()`) for PDF export
- Course and timetable data stored as static JS modules, generated from the university's Excel sheets with python scripts and pandas library.
- Deployed on Netlify


