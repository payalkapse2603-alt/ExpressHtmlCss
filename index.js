const { log } = require('console');
const express = require('express')
const path = require('path')

const app = new express()

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended:true}))

 
app.listen(3000, (req, res) => {
    console.log("Connected Successfully....");
})
 

app.get('/Registration', (req,res) => {
    res.render('Registration')
})

app.post('/Registration',(req,res) => {
    const {fname, lname, uname, email, pass} = req.body
    console.log(`FirstName: ${fname} ,LastName: ${lname} ,UserName: ${uname} ,Email: ${email} ,Password: ${pass}` );
    res.send('Registration Successful')
 
})

