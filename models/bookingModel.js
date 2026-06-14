let { MongoClient, ObjectId } = require("mongodb");
let url = process.env.MONGO_URL;

let addBooking = (obj, res) => 
{
    
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.insertOne(obj)
    .then((result)=>res.send(result)) 
    .catch((err)=>res.send(err))
    .finally(()=>client.close());    

}

let getAllBookings = (res) => 
{
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.find({})
    .toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let updateBooking = (id, data, res) =>
{
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.updateOne({ _id: new ObjectId(id) }, { $set: data })
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());
}
let readBooking = (id, res) =>
{
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.findOne({ _id: new ObjectId(id) })
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());
}
let deleteBooking = (id, res) =>
{
        let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.deleteOne({ _id: new ObjectId(id) })
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());
}
let createBooking = (obj, res) =>
{
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.insertOne(obj)
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());
}

module.exports = { addBooking, getAllBookings, updateBooking, readBooking, deleteBooking, createBooking };
