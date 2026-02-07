const express = require("express");
const session = require("express-session");
const path = require("path");
const nocache = require("nocache");

const app = express();



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(nocache());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true, // important
    cookie: {
      maxAge: 60 * 60 * 1000 // 1 hour
    }
  })
);

app.get("/", (req,res) => {
    res.redirect("/login");
});

const user = {
  username: "Anaswara",
  password: "0987654321"
};

// login
app.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/home");
  }

  const { invalid } = req.query;
  res.render("login", { invalid });
});

// post login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // validation
  if (username === user.username && password === user.password) {
    req.session.user = username;
    return res.redirect("/home");
  }

  else {
     return res.redirect("/login?invalid=1");
  }
 
});

// logout
app.post("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.send("Logout failed");
    }
    else {
        res.redirect("/login");
    }
    
  });
});

// Routing

// home
app.get("/home", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  res.render("home", {
    username: req.session.user
  });
});

// server start
app.listen(5004, () => {
  console.log("Server running at http://localhost:5004/login");
});
