const express = require("express");
const app = express();
const port = 3000;

app.use(express.json()); // required for POST/PUT

// ROUTES
app.use("/customers", require("./routes/customerRoutes"));
app.use("/restaurants", require("./routes/restaurantRoutes"));
app.use("/orders", require("./routes/orderRoutes"));

app.get("/", (req, res) => {
  res.send("Welcome to the Order API :)");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
