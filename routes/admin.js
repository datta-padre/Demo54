var express = require("express");
var route = express.Router();
var exe = require("../connection")
var jwt = require("jsonwebtoken");

let KEY="asdfghjkl"


route.get("/login",function(req,res){
    res.render("admin/login.ejs")
})

route.post("/do_login", async function(req,res){
    let sql = ` SELECT * FROM user WHERE email ='${req.body.email}' AND password ='${req.body.password}'`
    let data = await exe(sql);
    if(data.length>0){
        let token = jwt.sign({email:req.body.email},KEY);
        res.cookie("token",token);
        res.redirect("/admin/dashbord");
    }else{
        res.redirect("/admin/login")
    }
})


function verifyToken(req,res,next){
    let token = req.cookies.token;

    if(!token){
        res.redirect("/admin/login")
    }else{
        next();
    }   
}

route.get("/dashbord",verifyToken,function(req,res){
    res.render("admin/dashbord.ejs")
})

route.get("/",verifyToken,function(req,res){
    res.render("admin/dashbord.ejs")
})

route.get("/hero_section", verifyToken,function(req,res){
    res.render("admin/Hero_Section.ejs")
})

route.post("/save_hero_section", async function(req,res){
    let d = req.body;
    // part 1 
    let img = Date.now()+req.files.hero_image.name;
    req.files.hero_image.mv("public/"+img);

    // part 2 

    let sql = `UPDATE hero_section 
        SET 
         hero_image='${img}',
         fullname='${d.fullname}',
         position='${d.position}',
         details='${d.details}'
         WHERE hero_section_id= 1`;

    let data = await exe(sql);

    res.redirect("/admin/hero_section")
})

route.get("/about", verifyToken,function(req,res){
    res.render("admin/About.ejs")
})

route.post("/save_about", async function(req,res){

    var d = req.body;
    // part 1 
        let img = Date.now()+req.files.image.name;
        req.files.image.mv("public/"+img);

    // part 2

    let sql = ` UPDATE about SET 
    title = '${d.title}',
    details = '${d.details}',
    image = '${img}'
    WHERE about_id =1`;

    let data = await exe(sql);

    res.redirect("/admin/about")
})

route.get("/skills", verifyToken, async  function(req,res){
    let sql = ` SELECT * FROM skills`
    let skills = await exe(sql);
    let obj = {"skills":skills}
    res.render("admin/skills.ejs",obj)
})

route.post("/save_skills", async function(req,res){
    let sql = ` INSERT INTO skills(skills) 
    VALUES ('${req.body.skills}')`
    let data = await exe(sql);
    res.redirect("/admin/skills")
})

route.get("/delete_skills/:id", async function(req,res){
    let id = req.params.id;
    let sql = `DELETE FROM skills WHERE skills_id ='${id}'`
    let data = await exe(sql);
    res.redirect("/admin/skills")
})

route.get("/edit_skills/:id",async function(req,res){
    let id = req.params.id; 
    let sql = `SELECT * FROM skills WHERE skills_id = '${id}'`;
    let skill = await exe(sql);
    res.send(skill)
})

route.get("/education", verifyToken, async function(req,res){
    let sql = ` SELECT * FROM education`
    let education = await exe(sql);
    let obj = {"education_list":education}
    res.render("admin/education.ejs",obj)
})


route.post("/save_education", async function(req,res){
    var d = req.body;
    let sql =` INSERT INTO education (education,startYear,endYear,collegeName)
    VALUES ('${d.education}','${d.startYear}','${d.endYear}','${d.collegeName}')`
    var data = await exe(sql);
    res.redirect('/admin/education')
})

route.get("/projects", verifyToken, async function(req,res){
    let sql = ` SELECT * FROM projects`
    let data = await exe(sql);
    let obj = {"projects":data}
    res.render("admin/projects.ejs",obj)
})

route.post("/save_project", async function(req,res){
    let d = req.body;
    // part 1
    let img = Date.now()+req.files.image.name;
    req.files.image.mv("public/"+img)
    // part 2 
    let sql = ` INSERT INTO projects (title,image,technology,github,live,details)
    VALUES 
    ('${d.title}','${img}','${d.technology}','${d.github}','${d.live}','${d.details}')`
    
    let data = await exe(sql);
    res.redirect("/admin/projects")
})

route.get("/contact", verifyToken,async function(req,res){
    let sql = ` SELECT * FROM contact_messages`
    let data = await exe(sql);
    let obj = {"contact_messages":data}
    res.render("admin/contact.ejs",obj)
})

module.exports = route;

// CREATE TABLE hero_section(
//     hero_section_id INT PRIMARY KEY AUTO_INCREMENT ,
//     hero_image  Text,
//     fullname VARCHAR(100),
//     position VARCHAR(100),
//     details TEXT
// );


// CREATE TABLE about(
//     about_id INT PRIMARY KEY AUTO_INCREMENT,
//     title Text,
//     details Text,
//     image TEXT
// );

// CREATE TABLE skills(
//     skills_id INT PRIMARY KEY AUTO_INCREMENT ,
//     skills VARCHAR(20);
// )