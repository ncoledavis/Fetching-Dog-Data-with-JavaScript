const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files (index.html, app.js) from the current directory
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Dog Breeds Explorer is running at http://localhost:${PORT}`);
});
