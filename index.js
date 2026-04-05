import express from "express";
import fs from "fs";
const app = express();
app.use(express.json());
const filePath = "./users.json";
const readUsers = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const writeUsers = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data))
};

app.post('/user',(req,res)=>{
    let users = readUsers();
    let {name,age,email} = req.body;
    if(users.find(user=>user.email == email)){
        return res.json({message:"email already exists"});
    }   
    users.push({id:users.length+1,name,age,email});
    writeUsers(users);
    res.json({message:"user added successfully",users});
});
app.patch('/user/:id',(req,res)=>{
    let users = readUsers();
    let { id } = req.params;
    let { name, age, email } = req.body;

    let exsistedUser = users.find(user => user.id == id);

    if (!exsistedUser) {
        return res.json({ message: "user not found" });
    }
else{
    if (name !== undefined) exsistedUser.name = name;
    if (age !== undefined) exsistedUser.age = age;
    if (email !== undefined) exsistedUser.email = email;

    writeUsers(users);

    res.json({ message: "user updated successfully", users });
    }
});
app.delete('/user/:id',(req,res)=>{
    let users = readUsers();
let{id} = req.params;
let userIndex = users.findIndex(user=>user.id == id);   
if(userIndex == -1){
    return res.json({message:"user not found"});
}
users.splice(userIndex,1);
writeUsers(users);
res.json({message:"user deleted",users});
})

app.get('/user/getByName',( req,res)=>{
let users = readUsers();
let{name} = req.query;
let user = users.find(user=>user.name == name);
if(!user){
    return res.json({message:"user not found"});
}
else{
res.json(user);
}
})
app.get('/user',( req,res)=>{
let users = readUsers();
res.json(users);
})
app.get('/user/filter',( req,res)=>{
let users = readUsers();
let minAge = req.query.minAge;
let filteredUsers = users.filter(user=>user.age >= minAge);
if(filteredUsers.length == 0){
    return res.json({message:"no users found "});
}
res.json(filteredUsers);
})
app.get('/user/:id',( req,res)=>{
let users = readUsers();
let{id} = req.params;
let userData = users.find((user)=>user.id == id);
if(userData){
    res.json(userData);
}else{
    res.json({message:"user not found"});
}
});
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})