const express = require('express')
const app = express()
app.use(express.json());
const {readFile, writeFile} = require("./File")
const port = 3000