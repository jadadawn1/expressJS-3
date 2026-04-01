var express = require('express');
var router = express.Router();
var users = [{name:'Ash', email:'ash@example.com', password:'password123'}];

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.post('/register', function(req, res) {
  console.log(req.body);
  users.push({name:req.body.name, email:req.body.username, password:req.body.password});
  res.redirect('/users');
});

function isUserExist(user){
  return users.some(u => u.email == user.email && u.password == user.password);
}

function getUserNameByEmail(user){
  return users.find(u => u.email == user.email && u.password == user.password);
}

router.post('/login', function(req, res) {
  console.log(req.body);
  if(isUserExist(req.body)){
    req.session.isAuthenticated = true;
    req.session.user = req.body.email;
    res.send(`Welcome ${getUserNameByEmail(req.body)}! You are now logged in.`);
  } else {
    res.redirect('/userauth.html');
  }
});

module.exports = router;
