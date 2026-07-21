// // console.log("sam")
// const express = require("express");

// mongoose.connect("mongodb://127.0.0.1:27017/yt-practice")
// .then(() => console.log("mongo connected"))
// .catch((err) => {
//     console.log("err" , err)
// }
// )
// const userSchema = mongoose.Schema({
//     firstName :{
//         type : String,
//         required: true
//     },
//     lastName :{
//         type : String

//     },
//     gender: {
//         type : String,
//         required: true
//     },
//     email: {
//     type: String,
//     required: true
// },
//     jobTitle :{
//         type : String
//     },

// } , {timestamps: true})

// const User = mongoose.model("user" , userSchema)

// const app = express();

// app.use(express.json())

// app.get("/api/users" , (req , res) =>{

//     return res.status(201).json({status : "kaytari"})

// })

// app.post("/api/users" , async(req , res) =>{
//     const body = req.body;

//     const result = await User.create({
//        firstName : body.firstName,
//        lastName : body.lastName,
//        gender: body.gender,
//        email : body.email,
//        jobTitle : body.jobTitle

//     })
//     return res.json(result)

// })

const express = require("express");
const URL = require("./model/url")
const urlRoute = require("./routes/url");

console.log("urlRoute =", urlRoute);
const {connectToMongoDB} = require('./connect')

const app = express();
const PORT = 8000



connectToMongoDB('mongodb://127.0.0.1:27017/short-url')
.then(() => console.log("mongodb connected "))

// agr koi bhi url se satrt hota he to urlRouteuse krn he

app.use(express.json())
app.use("/url" ,urlRoute)

app.get("/:shortId" , async(req , res) =>{
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push : {
        visitHistory: {
          timestamps: Date.now()
        }
      }
    }
  )
  res.redirect(entry.redirectURL);
})

app.listen(PORT, () => {
  console.log("server started");
});
