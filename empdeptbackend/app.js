//add all libraries
const express = require("express")
const app = express()
const bodyParser = require("body-parser")
const routes = require("./router/myrouter")
//done on 29/11


//CORS settings
app.use(function (req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
});


//add middleware
app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())
app.use("/",routes)

//start server
app.listen(4000,()=>{
    console.log("server started at port 4000")
})

module.exports=app;