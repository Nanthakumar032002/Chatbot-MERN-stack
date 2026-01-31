const express = require('express');
const Usercontroller = require('../controllers/Usercontroller')

const router = express.Router()


router.post('/signup', Usercontroller.Signup);
router.post('/login',Usercontroller.Login)

module.exports = router;