const express = require("express");
const path = require("path")
const app = express()
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'Public')));

app.get('/', (req, res) => {

    res.render('');
});

app.get('/', (req, res) => {

    res.render('');
});

app.get('/', (req, res) => {

    res.render('');
});

app.listen(8080, () => {
    console.log("Vinay Bhushan")
});