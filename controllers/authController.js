const userModel = require("../models/userModel");
const bcrypt = require('bcryptjs')
const JWT = require('jsonwebtoken')
const nodemailer = require('nodemailer')
// const { sendWelcomeEmail } = require("../services/emailService");
const { sendWelcomeEmail } = require("./services/emailService");

//REGISTER
const registerController = async (req,res) => {
    try {
        const {userName, email, password, phone, address, answer} = req.body;
        //validation
        if(!userName || !email || !password || !address || !phone || !answer){
            return res.status(500).send({
                seccess:false,
                message:'Please Provide All Fields'
            })
        }
        //check user
        const existing = await userModel.findOne({email})
        if(existing){
            return res.status(500).send({
            // return res.status(400).send({
                success:false,
                message:'Email Already Registered Please Login'
            })
        }

        //hashing password
        // var salt = bcrypt.genSaltSync(10);
        // const hashedPassword = await bcrypt.hash(password.salt)//encryption ke liye use hota h jitna jyada salt ka route rahega utna secure password rahega
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);


        //create new user
        const user = await userModel.create({
            userName,
            email,
            password:hashedPassword,
            address,
            phone,
            answer,
            });

            await sendWelcomeEmail(email, text);

        res.status(201).send({
            success:true,
            message:"Successfully Registered",
            user,
        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Register API',
            error
        })
    }


};




// module.exports = { registerController }






// const registerController = async (req, res) => {
//     try {
//         console.log("Step 1");

//         const { userName, email, password, phone, address } = req.body;

//         console.log("Step 2");

//         const existing = await userModel.findOne({ email });

//         console.log("Step 3");

//         if (existing) {
//             return res.status(409).json({
//                 success: false,
//                 message: "Email Already Registered"
//             });
//         }

//         console.log("Step 4");

//         const user = await userModel.create({
//             userName,
//             email,
//             password,
//             phone,
//             address
//         });

//         console.log("Step 5");

//         return res.status(201).json({
//             success: true,
//             user
//         });

//     } catch (error) {
//         console.error(error);
//     }
// };




//LOGIN
const loginController = async (req,res) => {
    try{
        const {email,password} = req.body;
        //validation
        if(!email || !password){
            return res.status(500).send({
                success:false,
                message:'Please Provide EMail or password'
            });
        }
        //check user
        const user = await userModel.findOne({ email });
        if(!user){
            return res.status(404).send({
                success:false,
                message:"User not found",
            });
        }

        //check user password | compare password
        const isMatch = await bcrypt.compare(password, user.password )
        if(!isMatch){
            return res.status(404).send({
                success: false,
                message: "Invalid Credentials",
            });
        }

        //token
        // const token = JWT.sign({id:user._id}, process.env.JWT_SECRET, {
        //     expiresIn: "7d",
        // })

        // Access Token
  const accessToken = JWT.sign(
    {
        id: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "25m"
    }
);

// Refresh Token
const refreshToken = JWT.sign(
    {
        id: user._id
    },
    process.env.REFRESH_SECRET,
    {
        expiresIn: "7d"
    }
);

        await sendWelcomeEmail(email,"welcome login" ,"welcome to login page");

        user.password = undefined;
        // res.status(200).send({
        //     success:true,
        //     message:'Login Successfully',
        //     token,
        //     user,
        // });

        res.status(200).send({
    success: true,
    message: "Login Successfully",
    accessToken,
    refreshToken,
    user,
});



    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Login API',
            error
        })
    }
}

//send email

const sendEmailController = async (req,res) => {
    try {
        let {receiver} = req.body;
        let transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth:{
                user:process.env.EMAIL,
                pass:process.env.EMAIL_PASSWORD
            },
            family: 4,
             tls: {
        rejectUnauthorized: false   // <-- ye line add karo
    }
        }) 

        const mailOption = {
            from:process.env.EMAIL,
            to:receiver,
            subject:"Welcome Email",
            text:`Welcome to our website, hope you like it ${receiver}`
        }
        let mailSend = await transporter.sendMail(mailOption);
        return res.status(200).send({
            message:"Message Send Successfully"
        })
      
    } catch (error) {
        console.log(error)
        res.status(500).send({
            status:false,
            message:'Error in send email API',
            error
        })
    }
};

// access token

const refreshTokenController = async (req,res) => {
    try {

        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).send({
                success: false,
                message: "Refresh Token Required"
            });
        }

        // Refresh Token Verify
        const decode = JWT.verify(
            refreshToken,
            process.env.REFRESH_SECRET
        );

        // New Access Token Generate
        const accessToken = JWT.sign(
            {
                id: decode.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "25m"
            }
        );

        return res.status(200).send({
            success:true,
            message:'Successfully login',
            accessToken,
            refreshToken
        });
    
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in refresh token ',
            error
        })
    }
};

 
module.exports = { registerController, loginController, sendEmailController, refreshTokenController };