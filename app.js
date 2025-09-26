// app.js
const express = require("express")
const path = require("path")

const app = express()
const PORT = process.env.PORT || 5500

// View engine setup
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Static files
app.use(express.static(path.join(__dirname, "public")))

// Home page route
app.get("/", (req, res) => {
  res.render("index", { title: "CSE Motors Home" })
})

// 404 fallback
app.use((req, res) => {
  res.status(404).send("Page not found")
})

app.listen(PORT, () => {
  console.log(`🚗 CSE Motors running at http://localhost:${PORT}`)
})
