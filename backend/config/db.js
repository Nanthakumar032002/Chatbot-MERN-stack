const mongoose = require('mongoose');


const connectDB = async()=>{
    try{
        await mongoose.connect('mongodb+srv://nk3472514_db_user:swonhdDdTIQ53Bi2@cluster0.cyj9jqq.mongodb.net/Item');
        console.log("Database connected successfully");
    }
    catch(err){
        console.log("Database connection failed", err);
    }
}
module.exports = connectDB;

