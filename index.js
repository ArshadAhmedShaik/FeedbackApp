const express = require("express");
const port = 3000;
const app = express();
const path = require("path");
let fbs = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
// for parsing URL-encoded form data 
app.use(express.urlencoded({
    extended: true
}));
// for parsing JSON data in incoming requests
app.use(express.json());

app.listen(port, () => {
    console.log(`The app is now listening at ${port}!`);
});

app.get("/", (req, res) => {
        res.redirect("/home");
});

app.get("/home", (req, res) => {
    res.render("home");
})

app.post("/submit", (req, res) => {
  const data = req.body;
  fbs.push(data);
  res.render("success", { name: data.name }); 
});

app.get("/feedbacks", (req, res) => {
    res.render("feedbacks", { fbs });   
});

app.use((req, res) => {
    res.send("<p>Page not found!</p>");
});





