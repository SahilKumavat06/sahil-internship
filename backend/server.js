const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
    
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const client = new MongoClient( "mongodb://localhost:27017/");

let db;

async function connectDB() {
  await client.connect();
  db = client.db("Users");
  console.log("Mongo Started!!!");
}

connectDB();

app.post("/users", async (req, res) => {

  const data = {
    firstname: req.body.firstname,
    lastname: req.body.lastname,
    password: req.body.password,
    age: req.body.age,
    contact: req.body.contact,
    gender: req.body.gender
  };

  await db.collection("userData").insertOne(data);

  res.json({ message: "User Registered" });
});


app.get("/users", async (req, res) => {

  const users = await db.collection("userData").find().toArray();

  res.json(users);

});

app.listen(3000,(err)=>{
    if (err) {
        console.log(err)
    }else{
        console.log('Server Done!!!')
    }
})