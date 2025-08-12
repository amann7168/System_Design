const express = require('express')
const cors=require('cors')
const app = express()
app.use(express.json());
app.use(cors())
const {readFile, writeFile} = require("./File.js")
const port = 3001

 
// const posts = []
app.post('/create_post', (req,res)=>{
    const posts = readFile() 
    const new_post = {
        id : posts.length + 1,
        title: req.body.title,
        content: req.body.content,
        author: req.body.author
    }
    posts.push(new_post)
    writeFile(posts);
    console.log(posts)
    res.status(201).json({
        msg: "Post created"
    })
})

app.get("/getAllPost",(req, res)=>{
    const posts=readFile()
    res.status(200).json(posts)
})

app.get("/getPost/:id",(req, res)=>{
    const posts=readFile()
    const id = req.params.id

    // const post = posts[id-1]
    // res.status(200).json(post)

    for(let index = 0; index < posts.length; index++){
        const post = posts[index];
        if(post.id==id){
            res.status(200).json(post)
        }
    }
    res.status(404).json({
        msg:"Post ID not found"
    })
})

app.get("/getAuthorPost/:author", (req, res)=>{
    const posts=readFile()

    const Author = req.params.author;
    const author_post = []
    for(let i=0;i<posts.length;i++){
        const post = posts[i];
        if(post.author===Author){
            author_post.push(post);
        }

    }
    res.status(200).json({
        message:"posts fetched successfully",
        posts:author_post
    });
    
})

app.get("/", (req, res)=>{
    res.send("Hello World!")
})
app.listen(port, () => {
    console.log("Server running...")
})

app.get("/home", (req,res)=>{
    res.send("Welcome to home page")
})



app.put("/editPost/:id",(req, res) => {
    const posts=readFile()
    const id = req.params.id

    for(let index = 0; index < posts.length; index++){
        const post = posts[index];
        if(post.id==id){
           // console.log("Post : - ", post)
           post.title = req.body.title,
           post.content = req.body.content,
           post.author = req.body.author
          // console.log("Updated Post :- ", post)
          writeFile(posts)
           return res.status(200).json({
            msg: "Post Updated......"
           });
           
        }
        
           
        
    }
     res.status(404).json({
            msg:"Post not found"
           });
})


app.delete("/deletePost/:id", (req, res) => {
    const posts = readFile()
    const id = req.params.id;
    for (let index = 0; index < posts.length; index++) {
        const post = posts[index];
        if (post.id == id) {
            posts.splice(index, 1);
            writeFile(posts)  
             return res.status(200).json({
                msg: "Post deleted"
            });
        }
    }
    res.status(404).json({
        msg: "Post Not Found...."
        });
});