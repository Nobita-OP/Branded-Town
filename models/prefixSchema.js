const mongo = require('mongoose');

const Schema = new mongo.Schema({
    Guild: String,
    Prefix: String
})

module.exports = mongo.model('prefix', Schema)