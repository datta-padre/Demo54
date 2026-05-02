var express = require("express");
var route = express.Router();
var exe = require("../connection");

route.get("/", async function(req,res){
    let sql = ` SELECT * FROM hero_section`;
    let sql1 = `SELECT * FROM about`;
    let sql2 = ` SELECT * FROM skills`
    let sql3 = ` SELECT * FROM education`
    let sql4 = ` SELECT * FROM projects`

    let data = await exe(sql);
    let data1 = await exe(sql1);
    let data2 = await exe(sql2);
    let education = await exe(sql3);
    let projects = await exe(sql4);
    let obj = {"hero_data":data,"about":data1,"skills":data2,"education":education,"projects":projects}

    console.log(data2)

    res.render("user/index.ejs",obj);
})

route.post("/save_contact",async function(req,res){
    let d = req.body;
    let sql = `INSERT INTO contact_messages (username,email,message) VALUES ('${d.username}','${d.email}','${d.message}')`
    let data = await exe(sql);
    res.redirect("/")
})

module.exports = route;


