const express = require('express');
const router = express.Router();
const{getPing,getRoot} =require('./controllers');

router.get('/',getRoot);
router.get('/ping',getPing);

module.exports = router;