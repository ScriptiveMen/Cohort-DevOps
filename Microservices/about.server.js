const express = require("express");

const app = express();

app.get("/about", (req, res) => {
  for (let i = 0; i <= 100000000; i++) {}
  res.send("Hello About");
});

app.listen(3001, () => {
  console.log("Server is running on http://localhost:3000");
});
