const express = require('express');
// const { registerController } = require('../controllers/authController');
const { registerController, loginController, sendEmailController } = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();


//routes
//REGISTER || POST
router.post('/register', registerController);


//LOGIN || POST
router.post('/login', loginController )

//send email
router.post('/sendEmail', sendEmailController )


module.exports = router;