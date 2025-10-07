const { ObjectId } = require("mongodb");



async function createUser(db) {
    const result  = db.collection("users").insertOne({name: "Ansab", age: 22})
    return result;
}

async function getUsers(db) {
    const result =await db.collection("users").find({}).toArray()
    console.log(result)
    return result
}

async function getUserById(db, id) {
    const result =await db.collection("users").findOne({_id: new ObjectId(id)})
    console.log(result)
    return result;
}

async function updateUser(db, id, data) {
    const result = await db.collection("users").updateOne({_id: new ObjectId(id)}, {$set: data})
    return result
   
}

async function deleteUser(db, id) {
    const result = await db.collection("users").deleteOne({_id: new ObjectId(id)})
    return result;
}

module.exports = {createUser, getUsers, getUserById, updateUser, deleteUser}