const {MongoClient} = require("mongodb");


const url = "mongodb://127.0.0.1:27017";


const connectDB = async() => {
    try {
        const client = new MongoClient(url)
        await client.connect();

        let db = client.db("instagram")
   
        console.log("DB is connected")
        return db;
    } catch (error) {
        console.log(error)
    }
    
}

module.exports = connectDB;
    
