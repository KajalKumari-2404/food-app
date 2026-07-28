const mongoose= require('mongoose')
//schema
const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:[true, 'user name is required']
    },
    email:{
        type:String,
        required:[true, 'email is required'],
    },
    password:{
        type:String,
        required:[true, 'password is required']
    },
    address:{
        type:Array,
    },
    phone:{
    type:String,
        required:[true, 'phone number is required']
    },
    usertype:{
        type:String,
        required:[true, 'user type is required'],
        default:'client',
        enum:['client', 'admin', 'driver']
    },
    profile:{
        type:String,
        default:'https://th.bing.com/th/id/OIP.dvPzAHlp_Tttshx0Th7yiQHaHa?w=171&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
    },
    answer:{
        type:String,
        required:[true,'Answer is required'],
    },
},
{ timestamps:true }
);


module.exports = mongoose.model('user', userSchema)