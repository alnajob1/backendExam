const mongoose=require('mongoose')



const connectString = process.env.DBconnectionString

mongoose.connect(connectString).then(() => {

    console.log("MongoDB connection established......")

}).catch(err => {

    console.log("MongoDB connection ERROR", err)

})