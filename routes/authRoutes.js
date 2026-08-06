const express = require('express');
// const { registerController } = require('../controllers/authController');
const { registerController, loginController, sendEmailController, refreshTokenController, } = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();


//routes
//REGISTER || POST
router.post('/register', registerController);


//LOGIN || POST
router.post('/login', loginController )//access + refresh

//send email
router.post('/sendEmail', sendEmailController )

//refresh token
router.post('/refresh', refreshTokenController )



module.exports = router;