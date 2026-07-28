const JWT = require('jsonwebtoken')//login me hamne isko encrypt kiya tha or middleware me isko decrypt karenge


module.exports = async (req,res,next) => {
    try{
        //get token from req.body
        const token = req.headers["authorization"].split(" ")[1]
        JWT.verify(token, process.env.JWT_SECRET,(err,decode) => {
            if(err){
            return res.status(401).send({
                success:false,
                message:'Un-Authorize User'
            })
           } else{
            // req.body.id = decode.id;
            req.user = decode;
            next();
           }
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Please Provide Auth Token',
            error
        })
    }
}


