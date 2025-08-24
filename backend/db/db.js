    const mongoose = require('mongoose')

    function connectDB(){
        mongoose.connect(process.env.DB_CONNECT)
        .then(()=>{
            console.log("connet to db");
            
        }).catch((err)=>{
            console.log(err)
        })
    }

    module.exports = connectDB; 