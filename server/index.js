import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import {MongoClient} from 'mongodb' ;
import bcrypt from 'bcrypt';
import process from 'process' ;


// Mongodb and beano connection string
const client = new MongoClient(process.env.Mongo_URL);
await client.connect();
console.log("MongoDB connected successfully");


// creating server here
const server = express(); 

// middleware()
server.use(express.json());  
server.use(express.urlencoded({ extended: true })); 
server.use(cors());  

// test route
server.get("/", function(request, response) {
    response.json({ message: "Beano API is running!" });
});


server.post("/signup", async function(request, response){

    console.log(request.body)

    const hashedPassword = await bcrypt.hash(request.body.password, 10)

    // sends data that includes firstname, email and password 
   await client.db("beano").collection("users").insertOne({ 
    firstname: request.body.firstname,
    lastname: request.body.lastname,
    email: request.body.email,
    password: hashedPassword
});

    response.send({
        message: "Thank You for registering",
        code: 'success'
    });

})

// login

server.post("/login", async function(request, response){
    console.log(request.body)

    // STEP 1: Find user by email
    const user = await client.db("beano").collection("users").findOne({
        email: request.body.email
    });

    // STEP 2: Check if user exists
    if (!user) {
        return response.send({ 
            message: "User not found",
            code: 'error'
        });
    }

    // STEP 3: Compare passwords
    const isPasswordCorrect = await bcrypt.compare(request.body.password,user.password);


    // STEP 4: Send response
    if (isPasswordCorrect) {
        response.send({ 
            message: "Login successful!",
            code: 'success'
        });
    } else {
        response.send({ 
            message: "Wrong password",
            code: 'error'
        });
    }
})



// to start server
server.listen(process.env.PORT, ()=> console.log(`server is listening on PORT:${process.env.PORT}`)); 
