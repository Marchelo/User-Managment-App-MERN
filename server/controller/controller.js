var Userdb = require('../model/model');

// create and save new user
exports.create = (req,res) => {
    // validate request
    if(!req.body){  // empty body check
        res.status(400).send({ message : "Content can not be empty!"});
        return;
    }

    // new user
    const user = new Userdb({   // creating new instance of Userdb model
        name : req.body.name,
        email : req.body.email,
        gender : req.body.gender,
        status : req.body.status
    });

    // save user in the database
    user
        .save(user)
        .then(data => {
            // res.send(data)
            res.redirect('/add-user'); // redirecting to add-user page after creating user
        })
        .catch(err =>{
            res.status(500).send({
                message : err.message || "Some error occurred while creating a create operation"
            });
        });
    
}

// retrieve and return all users / retrive and return a single user
exports.find = (req, res) => {
    // same function for both all users and single user
    
    if(req.query.id){  // if id is present in query parameters, retrieve single user
        const id = req.query.id;

        Userdb.findById(id)  // mongoose method to retrieve a single user by id
            .then(data => {
                if(!data){
                    res.status(404).send({ message : "Not found user with id "+ id})
                }else{
                    res.send(data)
                }
            })
            .catch(err => {
                res.status(500).send({ message : "Error retrieving user with id " + id})
            });

    }else{  // else retrieve all users  

        Userdb.find()  // mongoose method to retrieve ALL users
            .then(user => {
                res.send(user)
            })
            .catch(err => {
                res.status(500).send({ message : err.message || "Error Occurred while retrieving user information" })
            });
    }
    

}

// update a user identified by user id
exports.update = (req, res) => {
    if(!req.body){  // user sends empty body
        return res
            .status(400)
            .send({ message : "Data to update can not be empty"})
    }

    const id = req.params.id;       // getting id from request parameters

    Userdb.findByIdAndUpdate( // mongoose method to find user by id and update
        id, 
        req.body, 
        { useFindAndModify: false} // to avoid deprecation warning
    ) 
        .then(data => {
            if(!data){
                res.status(404).send({ message : `Cannot Update user with ${id}. Maybe user not found!`})
            }else{
                res.send(data)
            }
        })
        .catch(err =>{
            res.status(500).send({ message : "Error Update user information"})
        });

}

// delete a user with specified user id in the request
exports.delete = (req, res) => {
    const id = req.params.id;

    Userdb.findByIdAndDelete(id) // mongoose method to find user by id and delete
        .then(data => {
            if(!data){
                res.status(404).send({ message : `Cannot Delete with id ${id}. Maybe id is wrong`})
            }else{
                res.send({
                    message : "User was deleted successfully!"
                })
            }
        })
        .catch(err =>{
            res.status(500).send({
                message: "Could not delete User with id=" + id
            });
        });

}