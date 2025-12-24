const express = require('express');
const mongoose = require('mongoose');
 
const path = require('path');
const User = require('./models/User');

const app = express()

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended:true}))

 
app.listen(3000, (req, res) => {
    console.log("Connected Successfully....");
})

//connection with monodb 
 mongoose.connect("mongodb://127.0.0.1:27017/registration")
.then(() => {
  console.log("Database connected successfully");
})
.catch((err) => {
  console.log("Database connection error:", err);
});


 
//routing 
app.get('/Registration', (req,res) => {
    res.render('Registration')
})

app.post('/Registration', async(req,res) => {
    try {
    const {fname, lname, uname, email, pass} = req.body
    const user = new User({ fname, lname, uname, email, pass})
    await user.save()
    res.send("data have been saved successfully")
}
catch(err) {
    res.status(500).send("Server Error")
}
});


     
 

