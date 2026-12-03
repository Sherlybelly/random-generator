var express = require('express');
var router = express.Router();

const data = require('./data.json');
/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Random Generator', result: data[Math.floor(Math.random() * data.length)] });
});

module.exports = router
