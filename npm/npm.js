const express = require('express');
const app = express();

// middleware
app.use(function(req, res, next){
  console.log("Hi i'm middleware")
  next()
})

app.get('/', function(req, res){
  res.send("Hello world");

})
app.listen(3000)