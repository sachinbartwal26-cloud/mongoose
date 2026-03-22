const app = require("./app");
const connectDb = require("./config/db");
require("dotenv").config();
const startServer = async () => {
  await connectDb();

  app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
  });
};

startServer();

/*
// const express = require('express');
// const mongoose = require('mongoose');
// const dns = require('dns');
// dns.setServers([
//   '1.1.1.1',
//   '8.8.8.8'
// ])

// const app = express();
// const PORT = 3000;

// app.use(express.json()); // body parser //Matlab Express khud internally store karta hai req.body 

// // 🔹 Async MongoDB Connection
// const connectDB = async () => {
//   try {
//     await mongoose.connect('mongodb+srv://sachindrasinghbartwal_db_user:sMfbLXEveoZk29yQ@cluster2003.0tzau5a.mongodb.net/?appName=Cluster2003');
//     console.log('MongoDB Connected Successfully');
//   } catch (error) {
//     console.error('MongoDB Connection Failed nhi hu connec:', error.message);
//     process.exit(1);
//   }
// };

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, "Name is required"]
//   },
//   age: {
//     type: Number
//   },
//     email: {
//     type: String,
//      required: [true, "Email is required"],
//     unique: true
//   },
//   contact:{
//     type:Number
//   },
//   password:{
//     type:String
//   }
// }, { timestamps: true });

// // 🔹 Create Model
// const User = mongoose.model('User', userSchema);

// app.post('/create',async(req,res)=>{
// let user = await User.create(req.body)
// res.status(201).json({
//     success:"true",
//     message:"User created successfully",
//     user
// })
// })


// app.get('/read',async(req,res)=>{
//     let users = await User.find()
//     res.status(200).json({users})
// })


// app.get('/read/:id',async(req,res)=>{
//     let user = await User.findById(req.params.id)
//     res.status(200).json({user})
// })


// app.delete('/delete/:id',async(req,res)=>{
//     try{
//     let deltedUser = await User.findByIdAndDelete(req.params.id)
//     res.status(200).json({
//         success:true,
//         message:"User Deleted Successfully",
//         deltedUser
//     })
// }catch(err){
//     res.status(400).json({
//         message:err.message
//     })
// }
// })


// app.put('/update/:id',async(req,res)=>{
//    let updatedUser =  await User.findByIdAndUpdate(req.params.id,req.body)
//    res.status(200).json({
//     success:true,
//     message:"User updated successfully",
//     updatedUser
//    })
// })

// app.get('/',(req,res)=>{
//     res.send("Welcome")
// })


// // 🔹 Create Data API (POST)
// app.post('/users', async (req, res) => {
//   try {
//     const { name, email, age } = req.body;
//     const newUser = new User({
//       name,
//       email,
//       age
//     });
//     const savedUser = await newUser.save();
//     res.status(201).json({
//       success: true,
//       data: savedUser
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // 🔹 Start Server After DB Connect
// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// };

// startServer();


// //password:sMfbLXEveoZk29yQ
// //username:sachindrasinghbartwal_db_user



//self learning crud

// const express =  require('express');
// const mongoose = require('mongoose');
// const app = express();
// const dns = require('dns');
// dns.setServers([
//   '1.1.1.1',
//   '8.8.8.8'
// ])

// app.use(express.json());

// const connectDb = async()=>{
//   try{
//   await mongoose.connect('mongodb+srv://sachindrasinghbartwal_db_user:sMfbLXEveoZk29yQ@cluster2003.0tzau5a.mongodb.net/?appName=Cluster2003')
//   console.log("connection successfully");
//   }catch(err){
//       console.log("connection failed = "+ err.message);
//       process.exit(1)
//   }
// }

// const schema = new mongoose.Schema({
//   name:{
//     type:String,
//     required:[true, "Name is required"],
//     unique:true
//   },
//   email:{
//     type:String,
//     required:[true, "Name is required"],
//     unique:true
//   },
//   password:{
//     type:String,
//     required:true,
//   }
// }, {timestamps:true,
//   strict:true // Jo field schema me nahi hai wo ignore ho jayegi.
// })

// const User = mongoose.model("School", schema);

// app.post("/create", async(req, res)=>{
//   try{
//   const {name, email, password} = req.body;
//   const user = new User({name, email, password})
//   const data = await user.save();
//   res.status(201).json({
//     message:"user created successfully!!",
//     data
//   })
//   }catch(err) {
//        res.status(400).json({
//         message:"user create faild!!",
//         Error: err.message,
//        })
//   }
// })

// app.get("/fetch", async(req, res)=>{
//   try{
//   const fetch = await User.find();
//   res.status(200).json({fetch})
//   }catch (err){
//       res.status(400).json({
//         message:"Failed",
//         Error:err.message
//       })
//   }
// })

// app.get("/fetchById/:id", async(req, res)=>{
//   try{
//   const fetch = await User.findById(req.params.id);
//   res.status(200).json({fetch})
//   }catch (err){
//       res.status(400).json({
//         message:"Failed",
//         Error:err.message
//       })
//   }
// })

// app.put("/put/:id", async(req, res)=>{
//   try{
//   const update= await User.findByIdAndUpdate(req.params.id, req.body,   { returnDocument:"after", runValidators:true } );
//   res.status(200).json({
//     message:"update successfully",
//     update
//   })
//   }catch (err){
//       res.status(400).json({
//         message:"Failed",
//         Error:err.message
//       })
//   }
// })

// app.patch("/patch/:id", async(req, res)=>{
//   try{
//   const update= await User.findByIdAndUpdate(req.params.id, req.body, { returnDocument:"after" });
//   res.status(200).json({
//     message:"update successfully",
//     update
//   })
//   }catch (err){
//       res.status(400).json({
//         message:"Failed",
//         Error:err.message
//       })
//   }
// })


// app.get("/", (req, res)=>{
//   res.send("it's working");
// })

// const serverStart = async ()=>{
//   await connectDb();
//   app.listen(3000, (req, res)=>{
//   console.log("server is running on 3000");
// }) 
// }
// serverStart();
*/
