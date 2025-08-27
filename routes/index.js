var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


const aasa = {

};

const path = require('path');

router.get(['/apple-app-site-association'], (req, res) => {
    res.setHeader('content-type', 'application/octet-stream');
  res.sendFile(path.join(__dirname, '../public/apple-app-site-association'));
});


module.exports = router;

