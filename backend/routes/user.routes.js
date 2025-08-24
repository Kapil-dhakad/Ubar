const express = require('express')
const router = express.Router();
const {body } = require('express-validator')
const userController = require('../controllers/user.controller')

router.post('/register',[
    body('email').isEmail().withMessage('Inavlid Email'),
    body('fullname.firstname').isLength({min:3}).withMessage('first name must beat least 3 char'),
    body('password').isLength({min:6}).withMessage('first name must beat least 3 char')
],

userController.registerUser
)

module.exports = router;