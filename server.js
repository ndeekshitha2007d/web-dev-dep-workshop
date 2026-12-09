const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static('frontend'));

app.use(express.json());
const users = [
    {
        "id": 1891,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 1892,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]

//get all users
app.get("/api/users", function(req, res){
    res.status(200).json(users);
});

//add a user
var newid=1893;
app.post("/api/users", function(req, res){
    const newUser = {
        "id":newid++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    };
    users.push(newUser);
    res.status(201).json({
        "message" : "user added successfully",
        newUser
    });
});

//get user
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users/:id",function(req,res){
    const id=Number(req.params.id);
    const index=findIndex(id);
    if(index==-1){
         return res.status(404).json({
            "message": "User not found"
        });
    }
    //const user=users[index];
    return res.status(200).json(users[index]
        //{
        //"message": "User Found",
        //user
    //}
    )
});

//listens the app
app.listen(port, function(){
    console.log("Server is running on http://localhost:" + port);
});