const mysql=require("mysql")

var mysqlconnection = mysql.createConnection({

    host:'127.0.0.1',
    user:'root',
    password:'root123',
    database:'ashwin',
    port:3306
})

mysqlconnection.connect((err)=>{
    if(!err){
        console.log("Connection done ....");

    }
    else{
        console.log("Connection Failure ...."+JSON.stringify(err));
    }
})

module.exports=mysqlconnection;