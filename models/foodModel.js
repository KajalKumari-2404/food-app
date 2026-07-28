const mongoose= require('mongoose')
//schema
const foodSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true, 'Food title is required']
        },
        description:{
            type:String,
            required:[true,' food description is required']
        },
        price:{
            type:String,
            required:[true, ' food price is required']
        },
        imageUrl:{
            type:String,
            default:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbK0vTNJ6eDeGBXCPw_fTHCZjDPrlb7I1q71XfCmWzXw&s=10'
        },
        foodTags:{
            type:String,
        },
        category:{
            type:String,
        },
        code:{
            type:String,
        },
        isAvailable:{
            type:Boolean,
            default:true,
        },
        resturant:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Resturant'
        },
        rating:{
            type:Number,
            default:5,
            min:1,
            max:5
        },
        ratingCount:{
            type:String,
        },
    },
{ timestamps:true }
);


module.exports = mongoose.model("Foods", foodSchema)