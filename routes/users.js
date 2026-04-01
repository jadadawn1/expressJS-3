var express = require('express');
var router = express.Router();
const bcrypt = require('bcrypt');
var users = [
  // {name:'Ash', email:'ash@example.com', password:'password123'}, 
  {name:'John', email:'john@example.com', password:'$2b$10$.ByyC9jbjqP4Qdxr07wE2.eCVwVEr36y1aXYJkF19lPrjyHjTD23q'}];

/* GET users listing. */
router.get('/', function(req, res, next) {
  // res.send('respond with a resource');
  res.render('users');
});

router.post('/register', async function(req, res) {
  console.log(req.body);
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  console.log(hashedPassword);
  users.push({name:req.body.userinfo, email:req.body.username, password:hashedPassword});
  // res.send('success');
  printUsers();
  res.redirect('/users');
});

async function isUserExist(user){
  const hashedPassword = await bcrypt.hash(user.password, 10);
  console.log(hashedPassword);
  return users.some(u => u.email == user.email && u.password == hashedPassword);
}

async function authenticateUser(user){
  const hashedPassword = await bcrypt.hash(user.password, 10);
  console.log(hashedPassword);
  return users.find(u => u.email == user.email && u.password == hashedPassword);
}

async function getUserNameByEmail(email){
  const hashedPassword = await bcrypt.hash(user.password, 10);
  return users.find(u => u.email == user.email && u.password == hashedPassword);
}

router.post('/login', async function(req, res) {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (user) {
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      req.session.isAuthenticated = true;
      req.session.user = user.name;
      return res.render('userprofile', { username: user.name });
    }
  }
  res.redirect('/userauth.html');
});

router.get('/logout', function(req, res) {
  req.session.destroy(
    ()=>{
      console.log('session destroyed');
      return res.status(500).send('Logout failed');
    }
  );
  res.clearCookie('connect.sid');
  res.redirect('/users');
});

function printUsers(){
  users.forEach(u => console.log(u));
}

module.exports = router;
