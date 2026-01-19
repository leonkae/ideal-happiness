const mongoose = require('mongoose')

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Mongo Db connected succesfully')
    } catch (err){
        console.error('OOps huston we have a problem : ', err.message)
        process.exit(1)
    }
}

module.exports = connectDB