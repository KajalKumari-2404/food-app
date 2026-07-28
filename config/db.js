const mongoose = require('mongoose')

const dns = require("dns") //DNS module taaki hum manually reliable DNS servers set kar saken

dns.setServers(['8.8.8.8', '8.8.4.4']) //SRV record lookup ke liye Google DNS force karna, kyunki system ka default DNS block ho raha tha

const color = require("colors");
const { error } = require('console');

 //function mongodb database connection
   const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected To Database ${mongoose.connection.host}`.bgCyan)

    // }catch{
    //     console.log(`Connected To Database ${mongoose.connection.host}`.bgCyan)
    // }
    }catch (error) {
    console.error("Database Connection Error:", error);
}
 };

 module.exports = connectDB;