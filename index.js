const express = require("express");
const app = express();

const path = require("path");

let port = 3000;


app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.listen(port, ()=> {
    console.log(`app is listening on port ${port}`);
});

app.get("/portfolio", (req, res) =>{
    res.render("portfolio.ejs");
});