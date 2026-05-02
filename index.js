var express= require("express");
var userRoute = require("./routes/user");
var adminRoute = require("./routes/admin");
var bodparser = require("body-parser");
var upload = require("express-fileupload");
var session = require("express-session");
var CookieParser = require("cookie-parser");
require("dotenv").config();

var app = express();
app.use(CookieParser());
app.use(bodparser.urlencoded({extended:true}));
app.use(upload());
app.use(express.static("public/"))
app.use(session({
    saveUninitialized:true,
    resave:true,
    secret:"asdfghjkl"
}))

app.use("/",userRoute);
app.use("/admin",adminRoute);

app.listen(1000 || process.env.PORT);