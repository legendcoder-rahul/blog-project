const mongoose = require('mongoose')

async function ConnectToDb() {
    await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('connected to database');
        
    })
}

module.exports = ConnectToDb