# Dog Breeds Explorer

A simple web app that fetches and displays data from the [Dog API](https://dogapi.dog) using JavaScript's Fetch API. Built with Node.js and Express.
YouYube Link: https://youtu.be/G-ai5DO-8es
## What It Does

- Displays a random dog fact with a button to load a new one
- Lists dog groups that expand on click to show breeds in that group
- Shows a paginated list of all breeds (20 per page, two columns)
- Clicking any breed fetches and displays its detailed info (description, life span, weight, etc.)

## Project Structure

```
├── server.js          # Express server (serves static files on port 3001)
├── package.json       # Project config and dependencies
├── public/
│   ├── index.html     # Page layout and styles
│   └── app.js         # All fetch logic, DOM rendering, and interactivity
```

## How to Run

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```

3. Open http://localhost:3001 in your browser.

## Key Concepts Used

- **Fetch API** -- sends GET requests to the Dog API endpoints
- **async/await** -- handles asynchronous calls cleanly
- **Error handling** -- checks response status and catches network failures
- **DOM manipulation** -- dynamically builds HTML from API data
- **Event listeners** -- makes breeds and groups interactive (click to expand/view details)
- **Pagination** -- splits a large list into pages for easier browsing

## API Endpoints

| Endpoint | Purpose |
|----------|---------|
| `/api/v2/breeds` | All dog breeds |
| `/api/v2/breeds/{id}` | Single breed details |
| `/api/v2/facts?limit=1` | Random dog fact |
| `/api/v2/groups` | Dog breed groups |

Base URL: `https://dogapi.dog`
