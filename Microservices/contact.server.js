const express = require("express");

const app = express();

app.get("/contact", (req, res) => {
  for (let i = 0; i <= 100000000; i++) {}
  res.send("Hello Contact");
});

app.listen(3002, () => {
  console.log("Server is running on http://localhost:3000");
});
