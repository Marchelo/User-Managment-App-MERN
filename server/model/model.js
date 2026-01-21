// mongose Schema allows us to create structure of a document
const { name } = require('ejs');
const mongoose = require('mongoose');

var schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    gender: String,
    status: String
});

const Userdb = mongoose.model('userdb', schema); // userdb is the name of collection

module.exports = Userdb;