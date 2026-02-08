# Comment Reply System

A machine coding challenge implementation of a nested comment and reply system built with React and Vite.

## Features

- Post top-level comments
- Reply to comments (nested replies)
- View/hide nested replies
- Unique ID generation for each comment
- Recursive component structure for nested comments
- Timestamp tracking for each comment
- Responsive UI with Tailwind CSS

## Project Structure

```
src/
├── App.jsx                 # Main application component
├── Components/
│   └── Comment.jsx         # Reusable comment component with replies
├── hooks/
│   └── comment-hook.js     # Custom hook for comment management
├── data/
│   ├── data.js             # Sample comment data
│   └── utils.js            # Utility functions (ID generation)
├── App.css
├── index.css
└── main.jsx
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **JavaScript ES6+** - Modern JavaScript

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## How It Works

1. **Comments List** - The App component displays a list of top-level comments from the data
2. **Add Comment** - Users can add new comments using the textarea and submit button
3. **Reply to Comment** - Each comment has a "Reply" button to add nested replies
4. **Nested Display** - The Comment component recursively renders replies with proper nesting
5. **Unique IDs** - Each comment gets a unique ID combining timestamp and random string

## Custom Hook: `useComment`

The `useComment` hook manages all comment operations:

- Maintains comment state
- Handles adding new comments
- Recursively finds parent comment for nested replies
- Returns `comments` array and `addComment` function
