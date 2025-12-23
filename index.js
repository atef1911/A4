const express = require('express');

const app = express();

let users = [
    {id: 1, name: 'atef' , age: 27 ,email :'atef@gmail.com'},
    {id: 2, name: 'mohamed', age: 30, email :'mohamed@example.com'},
    {id: 3, name: 'ahmed', age: 35, email:'ahmed@example.com'},
    {id: 4, name: 'ali', age: 20, email:'ali@example.com'}
];

app.use(express.json());

// 1

app.post('/add-user', (req, res) => {
    let {name, age, email} = req.body;
    let id = users.length + 1;
    let newUser = users.find(user => user.email == email);
    if(!newUser) {
        users.push({id, name, age, email});
        res.json({message: 'User added', users});
    } else {
        res.json({message: 'User with this email already exists'});
    }
});



// 2

app.patch('/update-user/:id', (req, res) => {
    let {id} = req.params;
    let userIndex = users.findIndex(u => u.id == id);
    if(userIndex == -1) {
        res.json({message: 'User not found'});
    } else {
        let {name, age, email} = req.body;
        name ? users[userIndex].name = name : null;
        age ? users[userIndex].age = age : null;
        email ? users[userIndex].email = email : null;
        res.json({message: 'User updated', users});
    }
});




// 3

app.delete('/delete-user/:id', (req, res) => {
    let {id} = req.params;
    let userIndex = users.findIndex(u => u.id == id);
    if(userIndex !== -1) {
        users.splice(userIndex, 1);
        res.json({message: 'User deleted', users});
    } else {
        res.json({message: 'User not found'});
    }
});




// 4

app.get('/get-users-by-name/:name', (req, res) => {
    let {name} =req.params;
    let userName = users.find(u => u.name == name);
    if(userName) {
        res.json({message: 'User found', userName});
    } else {
        res.json({message: 'User not found'});
    }
});




// 5

app.get('/get-all-users', (req, res) => {
    res.json({message: 'All users', users});
});



// 6

app.get('/min-age/:age', (req, res) => {
    let {age} = req.params;
    let filteredUsers = users.filter(u => u.age >= age);
    if(filteredUsers.length > 0) {
        res.json({message: `Users with age >= ${age}`, filteredUsers});
    } else {
        res.json({message: 'No users found with the specified age criteria'});
    }
});




// 7

app.get('/get-users-by-id/:id', (req, res) => {
    let {id} =req.params;
    let user = users.find(u => u.id == id);
    if(user) {
        res.json({message: 'User found', user});
    } else {
        res.json({message: 'User not found'});
    }
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});



