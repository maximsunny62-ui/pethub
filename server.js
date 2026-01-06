
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(console.error);

app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.set("view engine","ejs");

app.use("/", require("./routes/public"));
app.use("/admin", require("./routes/admin"));

app.listen(process.env.PORT||3000,()=>{
 console.log("Live on port 3000");
});
