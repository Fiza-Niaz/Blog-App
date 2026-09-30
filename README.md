# MyBlog

MyBlog is a React blogging application for browsing articles, exploring categories, registering an account, and publishing posts. It includes an admin dashboard for managing articles and categories and viewing registered users.

## Features

- Browse, search, and read blog articles.
- Explore category pages and sort articles by date or title.
- Register, log in, view a profile, and publish a blog post.
- Manage articles in the admin dashboard: create, edit, search, and delete.
- Manage categories: add, rename, and delete. Renaming updates associated articles; deleting moves them to **Uncategorized**.
- View registered users and their roles in the dashboard.
- Start with 30 sample articles across 10 categories, with at least three articles in each category.

## Requirements

- Node.js and npm

## Run Locally

From the project directory, install dependencies and start the development server:

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The server reloads when source files change.

On Windows, `npm run dev` starts the app on port `3001`.

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Home, article search, and categories |
| `/category/:category` | Articles in a category |
| `/blog/:id` | Article details |
| `/create-blog` | Publish an article while signed in |
| `/register` | Create an account |
| `/login` | Sign in |
| `/profile` | Current account profile |
| `/dashboard` | Admin article, category, and user management |

To try the admin dashboard, register an account with the **Admin** role, sign in, and open `/dashboard`.

## Data and Security

This project currently has no server or database. Accounts, session information, and changes to articles and categories are stored in the browser's `localStorage`; they are not shared across browsers or devices. Clearing site data removes locally stored changes. The included starter articles and categories are provided by the app and can be edited through the dashboard.

The current registration and role checks are demonstration logic, not real access control. In particular, selecting the Admin role during registration is not secure. Do not use real passwords or expose this app as a production service without adding a backend, secure authentication, server-side authorization, and persistent database storage. Passwords are currently stored in browser storage as plain text.

## Project Structure

```text
src/
  components/   Shared navigation, article, category, and footer components
  data/         Sample articles and browser-storage helpers
  pages/        Home, account, article, category, and admin pages
  App.jsx       Router and application routes
public/         HTML shell and static public assets
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the development server on port 3000 |
| `npm run dev` | Run the development server on port 3001 (Windows) |
| `npm test` | Run the test suite in watch mode |
| `npm run build` | Create an optimized production build in `build/` |

## Tech Stack

- React
- React Router
- Create React App (`react-scripts`)
- Browser `localStorage` for demo persistence