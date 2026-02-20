const {mongoose}=require("mongoose");
require("dotenv").config();

const connectDB=async()=>{
 try{
  await mongoose.connect(process.env.MongoURL);
  console.log("Database Connected Sucessfully")
 }
 catch(error){
  console.log(error,"Database is not connected")
 }
}
module.exports=connectDB
//   const bcrypt = require("bcrypt");

// (async () => {
//   const hash = await bcrypt.hash("admin11@gmail.com", 10);
//   console.log(hash);
// })();