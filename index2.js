import express from "express";
const app = express();
app.use(express.json());
const filePath = "./users.json";
const readUsers = () => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

const writeUsers = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data))
};

// app.get('/users',(req,res)=>{
//     res.json(readUsers());
// });
app.post('/user',(req,res)=>{
    let {name,age,email} = req.body;
    console.log(name,age,email);
    const users = readUsers();
    if(users.find(user=>user.email == email)){
        return res.json({message:"email already exists"});
    }
    users.push({id:users.length+1,name,age,email});
    writeUsers(users);
    res.json({message:"user added successfully",users});
});
app.get('/get-users-by-id/:id',( req,res)=>{
let{id} = req.params;
let userData = users.find((user)=>user.id == id);
if(userData){
    res.json(userData);
}else{
    res.json({message:"user not found"});
}
});
app.patch('/user/:id',(req,res)=>{
let{id}=req.params;
let {name,age} = req.body;
let exsistedUser = users.find(user=>user.id == id);
if(!exsistedUser){
    return res.json({message:"user not found"});
}

exsistedUser.name = name;
exsistedUser.age = age;
res.json({message:"user updated successfully",users});
})

app.delete('/delete-user/:id',(req,res)=>{
let{id} = req.params;
let userIndex = users.findIndex(user=>user.id == id);
if(userIndex == -1){
    return res.json({message:"user not found"});
}
users.splice(userIndex,1);
res.json({message:"user deleted",users});
})
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})