const express = require("express");

const app = express();    

const port = 8080;

const path = require("path");

const { v4: uuidv4 } = require('uuid');

const methodoverride = require("method-override");



app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname,"public")));

app.use(methodoverride("_method"));


app.set("views engine","ejs");
app.set("views",path.join(__dirname , "views"));



let posts=[
    {
        id : uuidv4(),
        username : "Ayush",
        post : "i am happy"
    },
     {
        id :uuidv4(),
        username : "Prakhar",
        post : "i am pandit"
    },
     {
        id :uuidv4(),
        username : "Garima",
        post: "i am babu"
    },
];


// implementing GET

app.get("/posts", (req,res)=>{

res.render("index.ejs",{posts});

});

// implementing POST

// 1 serve the form 

app.get("/posts/new",(req,res)=>{

    res.render("new.ejs");
});

// 2 usingnew data

app.post("/posts",(req,res)=>{

    console.log(req.body);

    let {username,post}=req.body;

    let id = uuidv4();

    posts.push({id,username,post});

   // res.send("post request working");

  res.redirect("/posts");
});

//implementing GET/posts/:id

app.get("/posts/:id",(req,res)=>{

    let {id} = req.params;

    console.log(id);

    let data = posts.find((p)=> id === p.id);
    console.log(data);

    res.render("index2.ejs",{data})
});

//implementing PATCH

app.patch("/posts/:id",(req,res)=>{
    let{id} = req.params;
    let newcontent = req.body.post;
    let data = posts.find((p)=> id === p.id);

    data.post = newcontent;

  //  res.send("patch request working");
// cannot use multiple things like send and redirect togetjer
    res.redirect("/posts");
});

//editing the form

app.get("/posts/:id/edit",(req,res)=>{

    let {id} = req.params;
    let data = posts.find((p)=> id === p.id);
    res.render("edit.ejs",{data});

});

app.delete("/posts/:id",(req,res)=>{

    let {id} = req.params;

    posts = posts.filter((p)=> id !== p.id);

    res.redirect("/posts");
});

app.listen(port ,()=>{

    console.log(`listening through port ${port}`);
});



