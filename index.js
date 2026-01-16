const express = require('express')
const app = express()
// const cookieParser = require("cookie-parser")

const bcrypt = require('bcrypt')

// app.use(cookieParser())

// app.get('/', (req, res) => {
//   res.cookie("name", "utkarsh")
//   res.send("done")
// })

// app.get('/read', (req, res) => {
//   console.log(req.cookies)
//   res.send("raed page")
// })

// bcrypt
// salt=10

app.get('/', (req, res) => {
  // bcrypt.genSalt(10, function (err, salt) {

  //   bcrypt.hash("myPlaintextPassword", salt, function (err, hash) {
  //     console.log(hash)

  //   });
  // });

bcrypt.compare("myPlaintextPasswor", "$2b$10$v0sn4sG3bBYnX2BKo0oFd.bSlgZreVrf1lZzyly2BmKLkY9Y01qhO", function (err, result) {
    // result == true
    console.log(result)
  })



  res.send("hashing")
})

app.get('/read', (req, res) => {
  
})

app.listen(3000, () => {
  console.log("it's running..")

})