const mongoose= require('mongoose')
//schema
const categorySchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true,'category title is required']
        },
        imageUrl:{
            type:String,
            default:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbK0vTNJ6eDeGBXCPw_fTHCZjDPrlb7I1q71XfCmWzXw&s=10'
        },
    
},
{ timestamps:true }
);


module.exports = mongoose.model("Category", categorySchema)