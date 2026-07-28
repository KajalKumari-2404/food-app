//get user info
const bcrypt = require("bcryptjs");
const userModel = require('../models/userModel')
const getUserController = async (req,res) => {
    // res.status(200).send("User Data");
    // console.log(req.user.id);
    try {
//find user
     const user = await userModel.findById({_id:req.user.id})
     //validation
     if(!user){
        return res.status(404).send({
            success:false,
            message:'User Not Found'
        })
     }
     //hide password
     user.password = undefined
     //response
     res.status(200).send({
        success:true,
        message:'User get Successfully',
        user,
     });
    
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in Get User API',
            error
        })
    }
};


//UPDATE USER
const updateUserController = async (req,res) => {
    try {
        //find user
        const user = await userModel.findById({_id: req.user.id})
        //const user = await userModel.findById(req.user.id)
        //validation
        if(!user){
            return res.status(404).send({
                success:false,
                message:'user not found'
            })
        }
        //update
        const {userName, address, phone, } = req.body
        if(userName) user.userName = userName
        if(address) user.address = address
        if(phone) user.phone = phone

        //save user
        await user.save()
        res.status(200).send({
            success:true,
            message:"User Updated Successfully",
        });
        

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Update User API',
            error,
        })
    }
};

//RESET PASSWORD
const resetPasswordController = async (req,res) => {
    try{
        const { email,newPassword,answer} = req.body
        if(!email || !newPassword || !answer){
            return res.status(500).send({
                success:false,
                message:'Please provide all fields'
            })
        }
        const user = await userModel.findOne({email,answer})
        if(!user){
            return res.status(500).send({
                success:false,
                message:'user not found or invalid answer'
            })
        }
        //hashing password
        const salt = await bcrypt.genSalt(10);
       const hashedPassword = await bcrypt.hash(newPassword, salt);
       user.password = hashedPassword;
       await user.save();
       res.status(200).send({
        success:true,
        message:"password reset successfully",
       });


    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in password reset API',
            error
        })

    }
};

//update user password

const updatePasswordController = async (req,res) => {
    try{
        //find user
        const user = await userModel.findById({_id:req.user.id})
        //validation
        if(!user){
            return res.status(404).send({
                success:false,
                message:'User not found'
            })
        }
        //get data from user
        const {oldPassword, newPassword} = req.body
        if(!oldPassword || !newPassword){
            return res.status(500).send({
                success:false,
                message:'Please provide old or new password'
            })
        }

         //check user password | compare password
        const isMatch = await bcrypt.compare(oldPassword, user.password )
        if(!isMatch){
            return res.status(404).send({
                success: false,
                message: "Invalid old password",
            });
        }
        //hashing password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword
        await user.save();
       res.status(200).send({
        success:true,
        message:"Password updated",
       });

    } catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in password update api',
            error
        })
    }
};


//delete profile or account
const deleteProfileController = async (req,res) => {
    try {
     await userModel.findByIdAndDelete(req.params.id);
     return res.status(200).send({
        success:true,
        message:"Your account has been deleted",
     });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in delete profile api',
            error
        })
    }
};



module.exports = { getUserController, updateUserController, resetPasswordController, updatePasswordController, deleteProfileController };