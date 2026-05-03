const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({ origin: "*" }));

// Test root
app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

// API home
app.get("/api/home", (req, res) => {
  const data = [
  {
    title: "Customer",
    obj: { total: 100, total_m: 50, total_f: 50 },
  },
  {
    title: "Sale",
    obj: { total: 1000, due: 100 },
  },
  {
    title: "Expense",
    obj: { total: 100, total_m: 50, total_f: 50 },
  },
  {
    title: "Employe",
    obj: { total: 1000 },
  },
  {
    title: "Purchase",
    obj: { total: 1000 },
  },
  {
    title: "អ្នកមើល",
    obj: { total: 1000 },
  },
];
res.json({ list: data });

});
  
require("./src/route/category.route")(app);
require("./src/route/auth.route")(app);


const PORT = 8082;
app.listen(PORT, () => 
  console.log(`Server running: http://localhost:${PORT}`

  ));
