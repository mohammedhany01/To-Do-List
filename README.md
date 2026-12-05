# To-Do List

![To-Do-List live site](https://github.com/user-attachments/assets/eba73fea-fbb6-4d90-b35f-e3ad524b0f58)

**Live demo:** https://to-do-list-eta-one-78.vercel.app

A to-do list app built with React and Vite. Tasks are saved to a MockAPI backend, so they persist between reloads.


## What works

- Add a task (validated: required, at least 3 characters)
- Edit an existing task
- Delete a task
- Light and dark mode toggle
- Tasks shown as cards in a responsive grid

There is no "mark as done" option.

## Stack

- React 19, Vite
- React Bootstrap and Bootstrap 5
- Formik and Yup for the form and validation
- Axios for the API calls (MockAPI)

## Run locally

```bash
git clone https://github.com/mohammedhany01/To-Do-List.git
cd To-Do-List
npm install
npm run dev
```

Open http://localhost:5173.

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Notes

- The data lives in a shared public MockAPI endpoint set in `src/App.jsx`. Anyone running the app sees and edits the same tasks. To use your own list, create a MockAPI resource and replace the URL there.

## Author

Mohammed Hany (Zerox) - https://github.com/mohammedhany01
