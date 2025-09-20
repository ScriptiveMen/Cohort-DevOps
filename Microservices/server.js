const express = require("express");

const app = express();

app.get("/", (req, res) => {
  for (let i = 0; i <= 100000000; i++) {}
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
